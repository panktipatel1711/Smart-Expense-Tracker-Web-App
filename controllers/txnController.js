const Transaction = require('../models/Transaction');
const Category = require('../models/Category');

// Internal Static Exchange Conversion Engine Module
function calculateExchangeToBaseCurrency(amountValue, currencyISO) {
  const normalISO = currencyISO.toUpperCase();
  if (normalISO === 'INR') return amountValue;
  if (normalISO === 'USD') return amountValue * 83.50; // Dynamic mapping anchor stub
  return amountValue;
}

// Automated Rules Engine: Categorize transactions on the fly based on text cues
function runKeywordAutoCategorizerRules(descriptionText) {
  const normText = (descriptionText || '').toLowerCase();
  if (normText.includes('uber') || normText.includes('ola') || normText.includes('metro')) return 'Transport';
  if (normText.includes('zomato') || normText.includes('swiggy') || normText.includes('cafe')) return 'Food';
  if (normText.includes('amazon') || normText.includes('flipkart')) return 'Shopping';
  if (normText.includes('rent') || normText.includes('room')) return 'Housing';
  return null;
}

exports.appendNewTransactionEntry = async (req, res) => {
  try {
    const { amount, currency, type, description, categoryId, date } = req.body;
    
    let activeCategoryId = categoryId;
    const inferredCategoryTag = runKeywordAutoCategorizerRules(description);
    
    if (inferredCategoryTag) {
      const matchCategoryDocument = await Category.findOne({ name: inferredCategoryTag });
      if (matchCategoryDocument) {
        activeCategoryId = matchCategoryDocument._id;
      }
    }

    const calculatedBaseVolume = calculateExchangeToBaseCurrency(amount, currency || 'INR');

    const createdTransactionNode = new Transaction({
      userId: req.user.id,
      amount,
      currency,
      amountBase: calculatedBaseVolume,
      type,
      description,
      categoryId: activeCategoryId,
      date: date || new Date()
    });

    await createdTransactionNode.save();
    return res.status(211).json(createdTransactionNode);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to create transaction entry' });
  }
};

exports.fetchUserPaginatedLedger = async (req, res) => {
  try {
    const pageIndex = parseInt(req.query.page) || 1;
    const sizeCapLimit = parseInt(req.query.size) || 10;

    const queryDataItems = await Transaction.find({ userId: req.user.id })
      .sort({ date: -1 })
      .skip((pageIndex - 1) * sizeCapLimit)
      .limit(sizeCapLimit)
      .populate('categoryId', 'name icon');

    const calculatedTotalRowsCount = await Transaction.countDocuments({ userId: req.user.id });

    return res.status(200).json({
      items: queryDataItems,
      total: calculatedTotalRowsCount,
      page: pageIndex,
      size: sizeCapLimit
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to fetch ledger rows' });
  }
};

exports.purgeTransactionRow = async (req, res) => {
  try {
    const operationTargetId = req.params.id;
    const targetedRecord = await Transaction.findOneAndDelete({ _id: operationTargetId, userId: req.user.id });
    
    if (!targetedRecord) {
      return res.status(404).json({ error: 'Record not found or user context mismatch' });
    }
    return res.status(200).json({ success: true, purgedIdentity: operationTargetId });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to delete transaction' });
  }
};