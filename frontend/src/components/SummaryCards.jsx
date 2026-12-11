import { ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(Number(value || 0));

export default function SummaryCards({ summary }) {
  const { totalIncome = 0, totalExpenses = 0, netBalance = 0 } = summary;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      
      <div className="bg-cream border border-taupe rounded-xl overflow-hidden shadow-xs">
        <div className="h-1 w-full bg-brass" />
        <div className="p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone">
              Net Balance
            </span>
            <span className="p-2 rounded-lg bg-alabaster text-emerald-imperial">
              <Wallet className="w-4 h-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-espresso tabular-nums">
            {formatCurrency(netBalance)}
          </p>
        </div>
      </div>

      
      <div className="bg-cream border border-taupe rounded-xl p-6 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone">
            Total Income
          </span>
          <span className="p-2 rounded-lg bg-income/10 text-income">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
        <p className="mt-3 text-3xl font-semibold tracking-tight text-income tabular-nums">
          +{formatCurrency(totalIncome)}
        </p>
      </div>

      
      <div className="bg-cream border border-taupe rounded-xl p-6 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone">
            Total Expenses
          </span>
          <span className="p-2 rounded-lg bg-expense/10 text-expense">
            <ArrowDownRight className="w-4 h-4" />
          </span>
        </div>
        <p className="mt-3 text-3xl font-semibold tracking-tight text-expense tabular-nums">
          -{formatCurrency(totalExpenses)}
        </p>
      </div>
    </div>
  );
}
