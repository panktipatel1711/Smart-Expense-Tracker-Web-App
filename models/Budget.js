const mongoose = require('mongoose');

const BudgetSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: [1, 'Budget cap volume threshold must exceed single whole baseline']
  },
  period: {
    type: String,
    enum: ['monthly'],
    default: 'monthly'
  },
  startOn: {
    type: Date,
    required: true,
    default: Date.now
  }
});

// Enforce unique budget constraints per category per user
BudgetSchema.index({ userId: 1, categoryId: 1 }, { unique: true });

module.exports = mongoose.model('Budget', BudgetSchema);