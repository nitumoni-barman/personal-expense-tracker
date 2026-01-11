import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

function Dashboard({ transactions }) {
    
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((acc, t) => acc + t.amount, 0);

    const expense = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => acc + t.amount, 0);

    const balance = income - expense;
    
    const groupByCategory = (type) => {
        const grouped = {};
        transactions
            .filter(t => t.type === type)
            .forEach(t => {
                grouped[t.category] = (grouped[t.category] || 0) + t.amount
            });
        return Object.entries(grouped);
    }

    const expenseBreakdown = groupByCategory('expense');

    const chartData = {
        labels: expenseBreakdown.map(([cat]) => cat),
        datasets: [
            {
                data: expenseBreakdown.map(([, amt]) => amt),
                backgroundColor: [
                    '#4361ee', 
                    '#2ec4b6', 
                    '#e63946', 
                    '#3f37c9', 
                    '#f72585', 
                    '#4cc9f0', 
                    '#fca311', 
                    '#6c757d',
                ],
                borderColor: '#ffffff',
                borderWidth: 2,
            },
        ],
    };

    return (
        <div>
            {}
            <div className="summary-cards">
                <div className="card inc">
                    <h3>Total Income</h3>
                    <p>₹{income.toFixed(2)}</p>
                </div>
                <div className="card exp">
                    <h3>Total Expense</h3>
                    <p>₹{expense.toFixed(2)}</p>
                </div>
                <div className="card bal">
                    <h3>Net Balance</h3>
                    <p>₹{balance.toFixed(2)}</p>
                </div>
            </div>

            {}
            {expenseBreakdown.length > 0 && (
                <div className="card category-summary">
                    <h3>Expense Breakdown</h3>
                    {}
                    <div style={{ maxWidth: '350px', margin: '20px auto', position: 'relative' }}>
                        <Pie data={chartData} />
                    </div>
                </div>
            )}
        </div>
    )
}

export default Dashboard