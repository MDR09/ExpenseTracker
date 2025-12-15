const express = require('express');
const router = express.Router();
const expenseController = require('../controllers/expenseController');
const auth = require('../middleware/auth');

// All expense routes require authentication
router.use(auth);

// Analytics - order matters, more specific routes first
router.get('/analytics/category-summary', expenseController.getCategoryBreakdown);
router.get('/analytics/monthly-summary', expenseController.getMonthlyBreakdown);
router.get('/analytics/statistics', expenseController.getExpenseSummary);
router.get('/analytics/summary', expenseController.getExpenseSummary);

// CRUD operations - generic routes after specific ones
router.post('/', expenseController.createExpense);
router.get('/', expenseController.getExpenses);
router.get('/:id', expenseController.getExpenseById);
router.put('/:id', expenseController.updateExpense);
router.delete('/:id', expenseController.deleteExpense);

module.exports = router;