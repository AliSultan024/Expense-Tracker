import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import api from '../api/axios';

const CATEGORIES = ['Food', 'Housing', 'Transport', 'Utilities', 'Entertainment', 'Shopping', 'Salary', 'Investment', 'Other'];

export default function TransactionForm({ onSuccess, editingTransaction, onCancelEdit }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('EXPENSE');
  const [category, setCategory] = useState('Food');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  
  useEffect(() => {
    if (editingTransaction) {
      setTitle(editingTransaction.title);
      setAmount(String(editingTransaction.amount));
      setType(editingTransaction.type);
      setCategory(editingTransaction.category);
      setDate(new Date(editingTransaction.date).toISOString().split('T')[0]);
      setError('');
    } else {
      resetForm();
    }
  }, [editingTransaction]);

  const resetForm = () => {
    setTitle('');
    setAmount('');
    setType('EXPENSE');
    setCategory('Food');
    setDate(new Date().toISOString().split('T')[0]);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (Number(amount) <= 0) {
      return setError('Amount must be greater than zero.');
    }

    setLoading(true);
    try {
      const payload = {
        title: title.trim(),
        amount: parseFloat(amount),
        type,
        category,
        date,
      };

      if (editingTransaction) {
        await api.put(`/transactions/${editingTransaction.id}`, payload);
      } else {
        await api.post('/transactions', payload);
      }

      resetForm();
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save transaction.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-cream border border-taupe rounded-xl p-6 shadow-xs">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-semibold text-espresso">
            {editingTransaction ? 'Edit Transaction' : 'Record Transaction'}
          </h2>
          <p className="text-xs text-stone mt-0.5">
            {editingTransaction ? 'Update entry details below' : 'Add a new income or expense entry'}
          </p>
        </div>
        {editingTransaction && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="p-1.5 text-stone hover:text-espresso rounded-lg hover:bg-alabaster transition-colors cursor-pointer"
            title="Cancel edit"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-expense/8 border border-expense/25 text-expense text-xs">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Segmented Type Toggle */}
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-alabaster border border-taupe rounded-lg">
          <button
            type="button"
            onClick={() => setType('EXPENSE')}
            className={`py-1.5 text-xs font-semibold uppercase tracking-wider rounded-md transition-colors cursor-pointer ${
              type === 'EXPENSE'
                ? 'bg-cream text-expense shadow-2xs border border-taupe/60'
                : 'text-stone hover:text-espresso'
            }`}
          >
            Expense
          </button>
          <button
            type="button"
            onClick={() => setType('INCOME')}
            className={`py-1.5 text-xs font-semibold uppercase tracking-wider rounded-md transition-colors cursor-pointer ${
              type === 'INCOME'
                ? 'bg-cream text-income shadow-2xs border border-taupe/60'
                : 'text-stone hover:text-espresso'
            }`}
          >
            Income
          </button>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-stone mb-1.5">
            Description
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Artisanal Coffee or Monthly Retainer"
            className="w-full px-3.5 py-2 bg-alabaster border border-taupe rounded-lg text-sm text-espresso placeholder:text-stone/60 focus:outline-none focus:bg-cream focus:border-emerald-imperial transition-colors"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone mb-1.5">
              Amount ($)
            </label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full px-3.5 py-2 bg-alabaster border border-taupe rounded-lg text-sm text-espresso tabular-nums placeholder:text-stone/60 focus:outline-none focus:bg-cream focus:border-emerald-imperial transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone mb-1.5">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 bg-alabaster border border-taupe rounded-lg text-sm text-espresso focus:outline-none focus:bg-cream focus:border-emerald-imperial transition-colors"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-stone mb-1.5">
            Date
          </label>
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3.5 py-2 bg-alabaster border border-taupe rounded-lg text-sm text-espresso focus:outline-none focus:bg-cream focus:border-emerald-imperial transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 px-4 bg-emerald-imperial hover:bg-emerald-hover text-cream text-sm font-medium rounded-lg transition-colors disabled:opacity-60 cursor-pointer"
        >
          {loading
            ? 'Saving...'
            : editingTransaction
            ? 'Update Transaction'
            : 'Add Transaction'}
        </button>
      </form>
    </div>
  );
}
