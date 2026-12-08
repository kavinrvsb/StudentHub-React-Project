const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const studentRoutes = require('./routes/student.routes');

const app = express();

app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(',').map(value => value.trim())
    : '*'
}));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'StudentHub Student Management API is running',
    endpoints: {
      health: '/api/health',
      students: '/api/students'
    }
  });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'API is healthy' });
});

app.use('/api/students', studentRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.use((error, req, res, next) => {
  console.error(error);
  if (error.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ success: false, message: 'A student with this email already exists' });
  }
  if (error.code === 'ER_NO_SUCH_TABLE' || error.code === 'ECONNREFUSED') {
    return res.status(503).json({ success: false, message: 'Database is unavailable. Check MySQL and database setup.' });
  }
  return res.status(500).json({
    success: false,
    message: process.env.NODE_ENV === 'production' ? 'Internal server error' : error.message
  });
});

module.exports = app;
