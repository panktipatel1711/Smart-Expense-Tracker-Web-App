const Transaction = require('../models/Transaction');
const Budget = require('../models/Budget');
const mongoose = require('mongoose');

exports.getComprehensiveDashboardSummary = async (req, res) => {
  try {
    const activeUserId = new mongoose.Types.ObjectId(req.user.id);
    const trackingDateBounds = new Date();
    trackingDateBounds.setDate(1);
    trackingDateBounds.setHours(0, 0, 0, 0);

    // Advanced Mongoose Aggregation Pipeline for Financial Summaries
    const calculationAggregates = await Transaction.aggregate([
      { $match: { userId: activeUserId, date: { $gte: trackingDateBounds } } },
      {
        $group: {
          _id: null,
          totalInflow: { $sum: { $cond: [{ $eq: ["$type", "INCOME"] }, "$amountBase", 0] } },
          totalOutflow: { $sum: { $cond: [{ $eq: ["$type", "EXPENSE"] }, "$amountBase", 0] } }
        }
      }
    ]);

    const aggregates = calculationAggregates[0] || { totalInflow: 0, totalOutflow: 0 };

    // Group Spending by Category to power Frontend Visualization Charts
    const categoryDistributionMetrics = await Transaction.aggregate([
      { $match: { userId: activeUserId, type: 'EXPENSE', date: { $gte: trackingDateBounds } } },
      {
        $group: {
          _id: '$categoryId',
          totalBurned: { $sum: '$amountBase' }
        }
      },
      {
        $lookup: {
          from: 'categories',
          localField: '_id',
          foreignField: '_id',
          as: 'details'
        }
      },
      { $unwind: '$details' },
      {
        $project: {
          id: '$_id',
          name: '$details.name',
          value: '$totalBurned',
          _id: 0
        }
      }
    ]);

    // Active Category Budget Burn Tracker Engine
    const configuredBudgets = await Budget.find({ userId: activeUserId }).populate('categoryId');
    const dynamicBudgetAlertBanners = [];

    for (let budget of configuredBudgets) {
      const matchCategoryExpense = categoryDistributionMetrics.find(
        c => c.name === budget.categoryId.name
      );
      const computedSpendVolume = matchCategoryExpense ? matchCategoryExpense.value : 0;
      const metricsConsumptionRatio = computedSpendVolume / budget.amount;

      if (metricsConsumptionRatio >= 0.8) {
        dynamicBudgetAlertBanners.push({
          categoryName: budget.categoryId.name,
          limitVolume: budget.amount,
          consumedVolume: computedSpendVolume,
          severityStatus: metricsConsumptionRatio >= 1.0 ? 'CRITICAL_BREACH' : 'WARNING_THRESHOLD'
        });
      }
    }

    return res.status(200).json({
      summaryStats: {
        totalIncome: aggregates.totalInflow,
        totalExpenses: aggregates.totalOutflow,
        liquidBalance: aggregates.totalInflow - aggregates.totalOutflow
      },
      chartDistribution: categoryDistributionMetrics,
      activeAlerts: dynamicBudgetAlertBanners
    });

  } catch (error) {
    return res.status(500).json({ error: 'Operational database error inside aggregate pipeline' });
  }
};