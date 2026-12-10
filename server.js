require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Read JSON request bodies into req.body
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'CRUD API is running' });
});

app.use('/api/products', productRoutes);

// Unknown URL
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Central error handler (Express 5 sends errors from async functions here)
app.use((err, req, res, next) => {
  // Data breaks a schema rule, or has the wrong type
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ message: err.message });
  }
  // Request body is not valid JSON
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON in request body' });
  }
  console.error(err);
  res.status(500).json({ message: 'Something went wrong' });
});

// Connect to the database first, then start the server
connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('Could not connect to MongoDB:', err.message);
    process.exit(1);
  });
