const prisma = require('../prisma');


const getTransactions = async (req, res) => {
  try {
    const transactions = await prisma.transaction.findMany({
      where: { userId: req.userId },
      orderBy: { date: 'desc' },
    });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching transactions' });
  }
};

const createTransaction = async (req, res) => {
  try {
    const { title, amount, type, category, date } = req.body;

    if (!title || !amount || !type || !category) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const transaction = await prisma.transaction.create({
      data: {
        title,
        amount: parseFloat(amount),
        type,
        category,
        date: date ? new Date(date) : new Date(),
        userId: req.userId,
      },
    });

    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: 'Error creating transaction' });
  }
};

const updateTransaction = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { title, amount, type, category, date } = req.body;

    const existing = await prisma.transaction.findFirst({
      where: { id, userId: req.userId },
    });

    if (!existing) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    const updated = await prisma.transaction.update({
      where: { id },
      data: {
        title: title ?? existing.title,
        amount: amount !== undefined ? parseFloat(amount) : existing.amount,
        type: type ?? existing.type,
        category: category ?? existing.category,
        date: date ? new Date(date) : existing.date,
      },
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Error updating transaction' });
  }
};

const deleteTransaction = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const existing = await prisma.transaction.findFirst({
      where: { id, userId: req.userId },
    });

    if (!existing) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    await prisma.transaction.delete({ where: { id } });
    res.json({ message: 'Transaction deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting transaction' });
  }
};
const getSummary = async (req, res) => {
  try {
    // 1. Calculate total INCOME and total EXPENSE
    const totals = await prisma.transaction.groupBy({
      by: ['type'],
      where: { userId: req.userId },
      _sum: { amount: true },
    });

    let totalIncome = 0;
    let totalExpenses = 0;

    totals.forEach((item) => {
      const value = Number(item._sum.amount || 0);
      if (item.type === 'INCOME') totalIncome = value;
      if (item.type === 'EXPENSE') totalExpenses = value;
    });

    // 2. Break down expenses by category for dashboard charts
    const categoryBreakdown = await prisma.transaction.groupBy({
      by: ['category'],
      where: { userId: req.userId, type: 'EXPENSE' },
      _sum: { amount: true },
    });

    const expensesByCategory = categoryBreakdown.map((item) => ({
      category: item.category,
      total: Number(item._sum.amount || 0),
    }));

    res.json({
      totalIncome,
      totalExpenses,
      netBalance: totalIncome - totalExpenses,
      expensesByCategory,
    });
  } catch (error) {
    console.error('Summary error:', error);
    res.status(500).json({ message: 'Error calculating transaction summary' });
  }
};


module.exports = {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  getSummary,
};
