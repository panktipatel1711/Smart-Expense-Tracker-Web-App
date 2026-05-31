require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

// Bind Enterprise Routes Matrix Hooks
app.use('/api/transactions', require('./routes/transactions'));
app.use('/api/reports', require('./routes/reports'));

// Unified Global Application Error Boundaries Fallback interceptor
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Server error encountered within operational runtime layers.' });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT || 5000, () => {
      console.log(`[Core Systems Engine]: Execution platform spun up on port ${process.env.PORT || 5000}`);
    });
  })
  .catch(err => console.error('Database connection failure:', err));