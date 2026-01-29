const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');
require('dotenv').config();
const connectDB = require('./config/dbConnection');

// Connect to MongoDB
connectDB();

const app = express();
const port = process.env.PORT || 5000;

// ✅ CORRECT CORS CONFIG (THIS IS THE FIX)
app.use(cors({
  origin: 'http://localhost:5173', // frontend URL
  credentials: true
}));

// Middleware to parse JSON
app.use(express.json());

// Middleware to parse URL-encoded data
app.use(express.urlencoded({ extended: true }));

// Root route (TEST ROUTE)
app.get('/', (req, res) => {
  res.send('API is running...');
});

// User routes
app.use('/api/users', require('./routes/userRoutes'));

// Contact routes
app.use('/api/contacts', require('./routes/contactRoutes'));

// Error handler middleware (must be last)
app.use(errorHandler);

// Start server
app.listen(port, () => {
  console.log(`🚀 Server is running on http://localhost:${port}`);
});