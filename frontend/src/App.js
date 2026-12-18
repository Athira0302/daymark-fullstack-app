import React, { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

const getApiErrorMessage = (error, fallback) => {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return 'Cannot reach the task API. Start the backend with `node server.js` in the backend folder.';
    }

    if (error.response.status === 503) {
      return "Task storage is unavailable. Check that MongoDB Atlas allows this machine's IP address and that backend/.env has a valid MONGO_URI.";
    }
  }

  return fallback;
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [apiError, setApiError] = useState('');

  const fetchTasks = useCallback(async () => {
    try {
      const res = await axios.get('http://${window.location.hostname}:5000/api/tasks');
      setTasks(res.data);
      setApiError('');
    } catch (error) {
      setApiError(getApiErrorMessage(error, 'Could not load tasks. Please try again.'));
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const addTask = async (event) => {
    event.preventDefault();
    const taskTitle = title.trim();

    if (!taskTitle) return;

    try {
      const res = await axios.post('http://${window.location.hostname}:5000/api/tasks', {
        title: taskTitle,
      });
      setTasks((currentTasks) => [...currentTasks, res.data]);
      setTitle('');
      setApiError('');
    } catch (error) {
      setApiError(getApiErrorMessage(error, 'Could not add the task. Please try again.'));
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://${window.location.hostname}:5000/api/tasks/${id}`);
      setTasks((currentTasks) => currentTasks.filter((task) => task._id !== id));
      setApiError('');
    } catch (error) {
      setApiError(getApiErrorMessage(error, 'Could not delete the task. Please try again.'));
    }
  };

  return (
    <div className="app-shell">
      <div className="dashboard">
        <header className="topbar">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>daymark</span>
          </div>
          <span className="topbar-note">A calmer way to get things done</span>
        </header>

        <main className="main-content">
          <section className="welcome-panel">
            <p className="eyebrow">YOUR PERSONAL WORKSPACE</p>
            <h1>
              Make room for
              <br />
              <span>what matters.</span>
            </h1>
            <p className="welcome-copy">
              One thing at a time. Keep your next steps clear and your day moving.
            </p>
            <div className="task-summary" aria-live="polite">
              <span className="summary-number">{tasks.length}</span>
              <span>{tasks.length === 1 ? 'task' : 'tasks'} on your list</span>
            </div>
          </section>

          <section className="task-card" aria-labelledby="tasks-heading">
            <div className="card-heading">
              <div>
                <p className="eyebrow">THE OVERVIEW</p>
                <h2 id="tasks-heading">Your tasks</h2>
              </div>
              <span className="task-count">{tasks.length}</span>
            </div>

            {apiError && <p className="api-error" role="alert">{apiError}</p>}

            <form className="add-task-form" onSubmit={addTask}>
              <label className="visually-hidden" htmlFor="new-task">
                Add a task
              </label>
              <input
                id="new-task"
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="What needs your attention?"
              />
              <button className="add-button" type="submit" disabled={!title.trim()}>
                <span aria-hidden="true">+</span>
                Add task
              </button>
            </form>

            {tasks.length > 0 ? (
              <ul className="task-list">
                {tasks.map((task, index) => (
                  <li className="task-item" key={task._id}>
                    <span className="task-marker" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="task-title">{task.title}</span>
                    <button
                      className="delete-button"
                      type="button"
                      onClick={() => deleteTask(task._id)}
                      aria-label={`Delete ${task.title}`}
                      title="Delete task"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M4 7h16M10 11v6m4-6v6M6 7l1 13h10l1-13M9 7V4h6v3" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="empty-state">
                <span className="empty-icon" aria-hidden="true">
                  <svg viewBox="0 0 48 48">
                    <path d="M15 24.5 21 30l12-13" />
                    <circle cx="24" cy="24" r="19" />
                  </svg>
                </span>
                <h3>A fresh start</h3>
                <p>Add your first task above and take it from there.</p>
              </div>
            )}

            <div className="card-footer">
              <span className="footer-dot" aria-hidden="true" />
              Small steps add up.
            </div>
          </section>
        </main>

        <footer className="page-footer">
          <span>Made for a little more focus.</span>
          <span>DAYMARK <span className="footer-year">· 01</span></span>
        </footer>
      </div>
    </div>
  );
}

export default App;
