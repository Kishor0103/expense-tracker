function SummaryTotals({ transactions }) {
  const total = transactions.reduce((sum, tx) => sum + Number(tx.amount), 0);

  const categoryTotals = {};
  transactions.forEach(tx => {
    categoryTotals[tx.category] = (categoryTotals[tx.category] || 0) + Number(tx.amount);
  });

  return (
    <div className="bg-white p-4 rounded shadow mb-4 flex flex-col md:flex-row justify-between">
      <div>
        <h3 className="font-bold text-lg">Total Spent: ₹{total}</h3>
      </div>
      <div className="flex gap-4 flex-wrap">
        {Object.keys(categoryTotals).map(cat => (
          <div key={cat} className="bg-gray-100 p-2 rounded shadow-sm">
            {cat}: ₹{categoryTotals[cat]}
          </div>
        ))}
      </div>
    </div>
  );
}
