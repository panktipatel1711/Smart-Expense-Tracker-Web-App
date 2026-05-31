const { z } = require('zod');

const txValidateStructure = z.object({
  amount: z.number().refine(val => val !== 0, { message: "Value cannot be flat zero" }),
  currency: z.string().min(3).max(3),
  type: z.enum(['INCOME', 'EXPENSE']),
  description: z.string().optional(),
  categoryId: z.string().min(10),
  date: z.string().datetime().optional()
});

const validateTransactionInput = (req, res, next) => {
  try {
    txValidateStructure.parse(req.body);
    next();
  } catch (err) {
    return res.status(400).json({ error: 'Payload verification failure', details: err.errors });
  }
};

module.exports = { validateTransactionInput };