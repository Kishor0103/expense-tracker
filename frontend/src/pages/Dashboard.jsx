import { useState, useEffect } from "react";
import api from "../api";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import SummaryCharts from "../components/SummaryCharts";
import SummaryTotals from "../components/SummaryTotals";

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    const res = await api.get("/transactions");
    setTransactions(res.data);
  };

  useEffect(() => { fetchTransactions(); }, []);

  const handleAdd = (tx) => setTransactions([...transactions, tx]);
  const handleDelete = (id) => setTransactions(transactions.filter(tx => tx.id !== id));

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4 text-center">Expense Tracker Dashboard</h1>
      
      <TransactionForm onAdd={handleAdd} />
      
      <SummaryTotals transactions={transactions} />
      
      <SummaryCharts transactions={transactions} />
      
      <TransactionList transactions={transactions} onDelete={handleDelete} />
    </div>
  );
}
