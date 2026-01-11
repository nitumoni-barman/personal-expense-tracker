import { useState, useEffect } from 'react'
import TransactionForm from './TransactionForm'
import TransactionItem from './TransactionItem'
import Dashboard from './Dashboard'
import './App.css'

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions")
    return saved ? JSON.parse(saved) : [];
  })

  const [editingTransaction, setEditingTransaction] = useState(null)

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions))
  }, [transactions])

  const handleSaveTransaction = (transaction) => {
    if (editingTransaction) {

      setTransactions(prev => prev.map(t => t.id === transaction.id ? transaction : t))
      setEditingTransaction(null)
    } else {

      setTransactions(prev => [transaction, ...prev])
    }
  }

  const deleteTransaction = (id) => {
    if (window.confirm("Are you sure you want to delete this?")) {
      setTransactions(prev => prev.filter(t => t.id !== id))
    }
  }

  const editTransaction = (transaction) => {
    setEditingTransaction(transaction)

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app-container">

      <h1><img
        className="main-logo"
        src="/Logo.png"
        alt="logo"
      />
        i-Wallet</h1>

      <Dashboard transactions={transactions} />

      <TransactionForm
        onSaveTransaction={handleSaveTransaction}
        editingTransaction={editingTransaction}
      />

      <div className="transaction-list-container">
        <h3>Recent Transactions</h3>
        {transactions.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#888', marginTop: '20px' }}>No transactions yet.</p>
        ) : (
          transactions.map(item => (
            <TransactionItem
              key={item.id}
              item={item}
              onDelete={deleteTransaction}
              onEdit={editTransaction}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default App