const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const studentRoutes = require('./routes/student.routes');

const app = express();
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',').map(origin => origin.trim());

app.use(helmet());
app.use(cors({ origin: (origin, callback) => {
  if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) return callback(null, true);
  return callback(new Error('Origin is not allowed by CORS'));
}}));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => res.json({
  success: true,
  name: 'StudentHub API',
  message: 'Student management service is running.',
  health: '/api/health',
  students: '/api/students'
}));
app.get('/api/health', (req, res) => res.json({ success: true, message: 'API is healthy.' }));
app.use('/api/students', studentRoutes);
app.use((req, res) => res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` }));
app.use((error, req, res, next) => {
  console.error(error);
  if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({ success: false, message: 'That email address is already registered.' });
  if (['ER_NO_SUCH_TABLE', 'ER_BAD_DB_ERROR', 'ECONNREFUSED', 'ER_ACCESS_DENIED_ERROR'].includes(error.code)) {
    return res.status(503).json({ success: false, message: 'Database connection failed. Check MySQL is running and backend/.env credentials are correct.' });
  }
  if (error.message === 'Origin is not allowed by CORS') return res.status(403).json({ success: false, message: error.message });
  res.status(500).json({ success: false, message: process.env.NODE_ENV === 'production' ? 'Internal server error.' : error.message });
});
module.exports = app;
