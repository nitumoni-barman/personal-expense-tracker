import { useState, useEffect } from 'react'

function TransactionForm({ onSaveTransaction, editingTransaction }) {
    const [title, setTitle] = useState("")
    const [amount, setAmount] = useState("")
    const [type, setType] = useState("expense")
    const [category, setCategory] = useState("Food")

    const expenseCategories = ["Food", "Travel", "EMI", "Movies", "Utilities", "Medical", "Shopping", "Other"]
    const incomeCategories = ["Salary", "Rental Income", "Interest", "Investment", "Freelancing", "Other"]

    useEffect(() => {
        if (editingTransaction) {
            setTitle(editingTransaction.title)
            setAmount(editingTransaction.amount)
            setType(editingTransaction.type)
            setCategory(editingTransaction.category)
        }
    }, [editingTransaction])


    useEffect(() => {
        if (!editingTransaction) {
            setCategory(type === 'expense' ? expenseCategories[0] : incomeCategories[0])
        }
    }, [type, editingTransaction])

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title || !amount) return alert("Please fill all fields!");

        const transactionData = {
            id: editingTransaction ? editingTransaction.id : Date.now(),
            title,
            amount: parseFloat(amount),
            type,
            category
        }

        onSaveTransaction(transactionData)
        
        setTitle("")
        setAmount("")
        setType("expense")
        setCategory("Food")
    }

    return (
        <form className="transaction-form" onSubmit={handleSubmit}>
            <h3>{editingTransaction ? "Edit Transaction" : "Add New Transaction"}</h3>
            
            <div className="form-row">
                <select value={type} onChange={(e) => setType(e.target.value)} disabled={!!editingTransaction}>
                    <option value="expense">Expense (-)</option>
                    <option value="income">Income (+)</option>
                </select>

                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    {(type === 'expense' ? expenseCategories : incomeCategories).map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>

            <div className="form-row">
                <input 
                    type="text" 
                    placeholder="Description (e.g. Pizza)" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)} 
                />
                <input 
                    type="number" 
                    placeholder="Amount" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)} 
                />
            </div>

            <button type="submit" className="btn-primary">
                {editingTransaction ? "Update Transaction" : "Add Transaction"}
            </button>
        </form>
    )
}

export default TransactionForm