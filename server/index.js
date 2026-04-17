const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic route
app.get('/', (req, res) => {
  res.json({
    message: 'CrimeScope Backend API',
    version: '1.0.0',
    status: 'running',
  });
});

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

// Import routes
const crimesRouter = require('./routes/crimes');
const officersRouter = require('./routes/officers');
const zonesRouter = require('./routes/zones');
const analyticsRouter = require('./routes/analytics');

// Mount routes
app.use('/api/crimes', crimesRouter);
app.use('/api/officers', officersRouter);
app.use('/api/zones', zonesRouter);
app.use('/api/analytics', analyticsRouter);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✓ Server is running on http://localhost:${PORT}`);
  console.log(`✓ CORS enabled`);
  console.log(`✓ Routes loaded:`);
  console.log(`  - GET/POST /api/crimes`);
  console.log(`  - GET/PUT/DELETE /api/crimes/:id`);
  console.log(`  - GET/POST /api/officers`);
  console.log(`  - GET/PUT/DELETE /api/officers/:id`);
  console.log(`  - GET/POST /api/zones`);
  console.log(`  - GET/PUT/DELETE /api/zones/:id`);
  console.log(`  - GET /api/analytics/by-zone`);
  console.log(`  - GET /api/analytics/by-type`);
  console.log(`  - GET /api/analytics/evidence-stats`);
  console.log(`  - GET /api/analytics/severity-avg`);
});

module.exports = app;
