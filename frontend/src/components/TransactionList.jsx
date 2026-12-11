import { Pencil, Trash2 } from 'lucide-react';

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(Number(value || 0));

const formatDate = (dateString) =>
  new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

export default function TransactionList({ transactions, onEdit, onDelete }) {
  return (
    <div className="bg-cream border border-taupe rounded-xl overflow-hidden shadow-xs">
      <div className="px-6 py-5 border-b border-taupe flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-espresso">
            Ledger History
          </h2>
          <p className="text-xs text-stone mt-0.5">
            {transactions.length} recorded {transactions.length === 1 ? 'entry' : 'entries'}
          </p>
        </div>
      </div>

      {transactions.length === 0 ? (
        <div className="p-12 text-center">
          <p className="text-sm text-stone">
            No transactions recorded yet. Use the form above to add your first entry.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-alabaster/70 border-b border-taupe text-xs font-semibold uppercase tracking-wider text-stone">
                <th className="py-3.5 px-6">Description</th>
                <th className="py-3.5 px-6">Category</th>
                <th className="py-3.5 px-6">Date</th>
                <th className="py-3.5 px-6 text-right">Amount</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-taupe/70 text-sm">
              {transactions.map((tx) => {
                const isIncome = tx.type === 'INCOME';
                return (
                  <tr
                    key={tx.id}
                    className="hover:bg-alabaster/50 transition-colors"
                  >
                    <td className="py-4 px-6 font-medium text-espresso">
                      {tx.title}
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-alabaster border border-taupe text-stone">
                        {tx.category}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-stone">
                      {formatDate(tx.date)}
                    </td>
                    <td
                      className={`py-4 px-6 text-right font-semibold tabular-nums ${
                        isIncome ? 'text-income' : 'text-expense'
                      }`}
                    >
                      {isIncome ? '+' : '-'}
                      {formatCurrency(tx.amount)}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={() => onEdit(tx)}
                          className="p-1.5 text-stone hover:text-emerald-imperial hover:bg-alabaster rounded-lg transition-colors cursor-pointer"
                          title="Edit transaction"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDelete(tx.id)}
                          className="p-1.5 text-stone hover:text-expense hover:bg-alabaster rounded-lg transition-colors cursor-pointer"
                          title="Delete transaction"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
