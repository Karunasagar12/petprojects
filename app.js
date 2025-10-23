const express = require('express');
const app = express();

// Use environment variable for port, fallback to 3000
const PORT = process.env.PORT || 3000;

// Root route
app.get('/', (req, res) => {
  res.send('MedScribe demo app running');
});

// Health check route
app.get('/health', (req, res) => {
  res.status(200).send('healthy');
});

// Start server
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Graceful shutdown handling
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

module.exports = app;
