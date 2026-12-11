import { PieChart, Pie, ResponsiveContainer, Tooltip } from 'recharts';

const LUXURY_COLORS = [
  '#0F3D3E', // Imperial Forest Green
  '#C5A059', // Antique Brass
  '#5C4D3C', // Deep Bronze
  '#2E6F65', // Botanical Jade
  '#9A7B4F', // Burnished Gold
  '#8C3B3B', // Muted Burgundy
  '#78716C', // Warm Stone
];

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(Number(value || 0));

export default function CategoryChart({ data = [] }) {
  const totalSpent = data.reduce((acc, item) => acc + item.total, 0);

  // Attach fill color directly to each data entry for Recharts 3+
  const chartData = data.map((item, index) => ({
    ...item,
    fill: LUXURY_COLORS[index % LUXURY_COLORS.length],
  }));

  return (
    <div className="bg-cream border border-taupe rounded-xl p-6 shadow-xs flex flex-col justify-between h-full">
      <div>
        <h2 className="text-base font-semibold text-espresso">
          Expense Allocation
        </h2>
        <p className="text-xs text-stone mt-0.5">
          Breakdown of spending across categories
        </p>
      </div>

      {chartData.length === 0 ? (
        <div className="flex-1 flex items-center justify-center py-12 text-center">
          <p className="text-sm text-stone">
            Record an expense to see your category breakdown.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-6 my-auto pt-4">
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="total"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={84}
                  paddingAngle={3}
                  stroke="none"
                />
                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#E5DFD3',
                    borderRadius: '8px',
                    fontSize: '13px',
                    color: '#1C1917',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          
          <div className="space-y-3">
            {chartData.map((item) => {
              const percentage = totalSpent > 0 ? Math.round((item.total / totalSpent) * 100) : 0;
              return (
                <div key={item.category} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.fill }}
                    />
                    <span className="text-espresso font-medium">{item.category}</span>
                  </div>
                  <div className="text-right tabular-nums">
                    <span className="font-semibold text-espresso">
                      {formatCurrency(item.total)}
                    </span>
                    <span className="text-xs text-stone ml-2">({percentage}%)</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
