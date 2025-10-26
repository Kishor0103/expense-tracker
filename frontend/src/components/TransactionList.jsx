import api from "../api";

export default function TransactionList({ transactions, onDelete }) {
  const handleDelete = async (id) => {
    await api.delete(`/transactions/${id}`);
    onDelete(id);
  };

  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      <h2 className="font-bold mb-2">Transactions</h2>
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th>Amount</th>
            <th>Category</th>
            <th>Date</th>
            <th>Note</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(tx => (
            <tr key={tx.id} className="border-b">
              <td>₹{tx.amount}</td>
              <td>{tx.category}</td>
              <td>{tx.date}</td>
              <td>{tx.note}</td>
              <td>
                <button onClick={() => handleDelete(tx.id)} className="text-red-500">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
