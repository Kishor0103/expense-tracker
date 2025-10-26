import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts";

export default function SummaryCharts({ transactions }) {
  const colors = ["#8884d8", "#82ca9d", "#ffc658", "#ff7f50"];

  // Pie chart: spending by category
  const categoryTotals = {};
  transactions.forEach(tx => {
    categoryTotals[tx.category] = (categoryTotals[tx.category] || 0) + tx.amount;
  });
  const pieData = Object.keys(categoryTotals).map(key => ({
    name: key,
    value: categoryTotals[key]
  }));

  // Bar chart: spending over time
  const dateTotals = {};
  transactions.forEach(tx => {
    dateTotals[tx.date] = (dateTotals[tx.date] || 0) + tx.amount;
  });
  const barData = Object.keys(dateTotals).map(key => ({
    date: key,
    amount: dateTotals[key]
  }));

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-4">
      <div className="bg-white p-4 rounded shadow w-full md:w-1/2">
        <h2 className="font-bold mb-2">Spending by Category</h2>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-4 rounded shadow w-full md:w-1/2">
        <h2 className="font-bold mb-2">Spending Over Time</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={barData}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="amount" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
