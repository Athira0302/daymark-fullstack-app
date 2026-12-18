import { render, screen } from '@testing-library/react';
import axios from 'axios';
import App from './App';

jest.mock('axios', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
    delete: jest.fn(),
    isAxiosError: (error) => error?.isAxiosError === true,
  },
}));

test('shows backend guidance when the task API cannot be reached', async () => {
  const networkError = Object.assign(new Error('Network Error'), {
    isAxiosError: true,
  });
  axios.get.mockRejectedValue(networkError);

  render(<App />);

  expect(await screen.findByRole('alert')).toHaveTextContent(
    /start the backend with `node server\.js` in the backend folder/i
  );
});

test('shows database guidance when the task API reports unavailable storage', async () => {
  const databaseError = Object.assign(new Error('Request failed'), {
    isAxiosError: true,
    response: { status: 503 },
  });
  axios.get.mockRejectedValue(databaseError);

  render(<App />);

  expect(await screen.findByRole('alert')).toHaveTextContent(
    /MongoDB Atlas allows this machine's IP address/
  );
});
