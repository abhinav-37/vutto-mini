const express = require('express');
const cors = require('cors');
const expressWinston = require('express-winston');

const logger = require('./config/logger');
const { initializeDatabase } = require('./database/init');

require('dotenv').config();

const authRoutes = require('./routes/auth');
const bikeRoutes = require('./routes/bikes');

const app = express();
const PORT = process.env.PORT || 5000;

// Request & Response Logger
app.use(
  expressWinston.logger({
    winstonInstance: logger,
    meta: true, // log request + response metadata
    msg: "HTTP {{req.method}} {{req.url}}",
    expressFormat: true, // similar to morgan 'combined'
    colorize: true,
    requestWhitelist: ["headers", "body"], // log req headers + body
    responseWhitelist: ["body"], // log response body
  })
);
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/bikes', bikeRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Mini Vutto API is running' });
});

// Error Logger
app.use(
  expressWinston.errorLogger({
    winstonInstance: logger,
    msg: "Error {{err.message}}",
    dumpExceptions: true,
    showStack: true, // includes stack trace
  })
);

app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);

  try {
    await initializeDatabase();
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Failed to initialize database:', error);
    process.exit(1);
  }
});
