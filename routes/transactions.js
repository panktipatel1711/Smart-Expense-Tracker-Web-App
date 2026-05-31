const router = require('express').Router();
const txnController = require('../controllers/txnController');
const securityVerificationGuard = require('../middleware/authMiddleware');
const { validateTransactionInput } = require('../middleware/validateMiddleware');

router.post('/', securityVerificationGuard, validateTransactionInput, txnController.appendNewTransactionEntry);
router.get('/', securityVerificationGuard, txnController.fetchUserPaginatedLedger);
router.delete('/:id', securityVerificationGuard, txnController.purgeTransactionRow);

module.exports = router;