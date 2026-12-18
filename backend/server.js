require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const taskRoutes = require('./routes/taskroutes');
const app = express();

app.use(cors());
app.use(express.json()); // built-in body parser
app.use('/api/tasks', (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ message: 'Task database is not connected.' });
  }

  next();
});
app.use('/api/tasks', taskRoutes);
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI, )
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

app.get('/', (req, res) => {
  res.send('API Running');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server started on port ${PORT}`);
});