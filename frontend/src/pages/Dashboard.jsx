import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import SummaryCards from '../components/SummaryCards';
import TransactionForm from '../components/TransactionForm';
import CategoryChart from '../components/CategoryChart';
import TransactionList from '../components/TransactionList';

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    netBalance: 0,
    expensesByCategory: [],
  });
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = useCallback(async () => {
    try {
      const [txRes, summaryRes] = await Promise.all([
        api.get('/transactions'),
        api.get('/transactions/summary'),
      ]);
      setTransactions(txRes.data);
      setSummary(summaryRes.data);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const handleFormSuccess = () => {
    setEditingTransaction(null);
    fetchDashboardData();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this transaction permanently?')) return;
    try {
      await api.delete(`/transactions/${id}`);
      if (editingTransaction?.id === id) {
        setEditingTransaction(null);
      }
      fetchDashboardData();
    } catch (error) {
      console.error('Error deleting transaction:', error);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-sm text-stone">
        Loading your financial overview...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-espresso">
          Financial Overview
        </h1>
        <p className="text-sm text-stone mt-1">
          Monitor your net position, record entries, and track category spending
        </p>
      </div>

      
      <SummaryCards summary={summary} />

      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5">
          <TransactionForm
            onSuccess={handleFormSuccess}
            editingTransaction={editingTransaction}
            onCancelEdit={() => setEditingTransaction(null)}
          />
        </div>
        <div className="lg:col-span-7">
          <CategoryChart data={summary.expensesByCategory} />
        </div>
      </div>

      
      <TransactionList
        transactions={transactions}
        onEdit={(tx) => setEditingTransaction(tx)}
        onDelete={handleDelete}
      />
    </div>
  );
}
