const router = require('express').Router();
const reportController = require('../controllers/reportController');
const securityVerificationGuard = require('../middleware/authMiddleware');

router.get('/summary', securityVerificationGuard, reportController.getComprehensiveDashboardSummary);

module.exports = router;