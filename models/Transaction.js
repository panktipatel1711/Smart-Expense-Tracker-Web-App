const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User link context required'],
    index: true
  },
  amount: {
    type: Number,
    required: [true, 'Transaction numeric volume is mandatory'],
    validate: {
      validator: function(val) { return val !== 0; },
      message: 'Transaction cannot be flat zero'
    }
  },
  currency: {
    type: String,
    required: true,
    uppercase: true,
    trim: true,
    default: 'INR'
  },
  amountBase: {
    type: Number,
    required: true
  },
  type: {
    type: String,
    required: true,
    enum: ['INCOME', 'EXPENSE']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [240, 'Description bound context cap reached']
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now,
    index: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', TransactionSchema);