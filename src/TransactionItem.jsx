function TransactionItem({ item, onDelete, onEdit }) {
  return (
    <div className="transaction-item">
        <div className="t-info">
            <span className="t-title">{item.title}</span>
            <span className="t-category">{item.category} • {new Date(item.id).toLocaleDateString()}</span>
        </div>
        
        <div className="t-actions">
            <span className={`t-amount ${item.type}`}>
                {item.type === 'expense' ? '-' : '+'}₹{item.amount.toFixed(2)}
            </span>
            <button className="action-btn" onClick={() => onEdit(item)} title="Edit">✏️</button>
            <button className="action-btn" onClick={() => onDelete(item.id)} title="Delete">🗑️</button>
        </div>
    </div>
  )
}

export default TransactionItem