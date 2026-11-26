import { useState } from "react";
import ExpenseForm from "./ExpenseForm.jsx";

// sample data
const CATEGORIES = ["Food", "Transport", "School", "Fun", "Savings"];

const sampleExpenses = [
  { id: 1, name: "Lunch at canteen", amount: 1100, category: "Food" },
  { id: 2, name: "Tricycle and Racal", amount: 1100, category: "Transport" },
  { id: 3, name: "Printing and notebooks", amount: 1500, category: "School" },
  { id: 4, name: "Emergency fund", amount: 1000, category: "Savings" },
];

let nextId = 5;

// helper function to format as PH peso
function formatPeso(amount) {
  var sign = "";
  if (amount < 0) {
    sign = "-";
  }
  return sign + "₱" + Math.abs(amount).toFixed(2);
}

function BudgetPlanner() {
  const [expenses, setExpenses] = useState(sampleExpenses); // the list of expenses
  const [budget, setBudget] = useState("5000"); // the budget typed in the box
  const [filter, setFilter] = useState("All"); // the selected category

  const budgetNumber = Number(budget); // turn the text into a number
  const budgetValid = budgetNumber > 0; // true only if the budget is more than 0

  let spent = 0;
  for (let i = 0; i < expenses.length; i++) {
    if (expenses[i].category !== "Savings") {
      spent = spent + expenses[i].amount;
    }
  }

  const remaining = budgetNumber - spent;

  let percent = 0;
  if (budgetValid) {
    percent = Math.round((spent / budgetNumber) * 100);
    if (percent > 100) {
      percent = 100;
    }
  }

  // message under the progress bar
  let status = "";
  if (budgetValid === false) {
    status = "Enter a monthly budget above 0.";
  } else if (remaining < 0) {
    status = "Over budget! Cut back on wants.";
  } else if (percent >= 80) {
    status = "Careful, you used 80% or more.";
  } else {
    status = "On track. Keep going!";
  }

  let remainingText = "--";
  if (budgetValid) {
    remainingText = formatPeso(remaining);
  }

  let remainingClass = "";
  if (remaining < 0) {
    remainingClass = "over"; // red text
  }

  let barClass = "bar-fill";
  if (percent >= 80) {
    barClass = "bar-fill warn"; // red bar
  }

  function getCategoryTotal(category) {
    let total = 0;
    for (let i = 0; i < expenses.length; i++) {
      if (expenses[i].category === category) {
        total = total + expenses[i].amount;
      }
    }
    return total;
  }

  let visible = expenses;
  if (filter !== "All") {
    visible = expenses.filter((expense) => expense.category === filter);
  }

  function addExpense(name, amount, category) {
    const newExpense = { id: nextId, name: name, amount: amount, category: category };
    nextId = nextId + 1;
    setExpenses(expenses.concat([newExpense]));
  }

  function removeExpense(id) {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  }

  let expenseList;
  if (visible.length === 0) {
    expenseList = <p className="empty">No expenses in this category yet.</p>;
  } else {
    expenseList = (
      <div className="table-wrap">
        <table>
          <tbody>
            <tr><th>Item</th><th>Category</th><th>Amount</th><th>Action</th></tr>
            {visible.map((expense) => (
              <tr key={expense.id}>
                <td>{expense.name}</td>
                <td>{expense.category}</td>
                <td>{formatPeso(expense.amount)}</td>
                <td>
                  <button className="btn btn-small" type="button" onClick={() => removeExpense(expense.id)}>
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div>
      <div className="planner">
        <div className="panel">
          <label className="first-label" htmlFor="budget">Monthly budget (₱)</label>
          <input id="budget" type="number" value={budget} onChange={(event) => setBudget(event.target.value)} />
          {budgetValid === false && <p className="error">Budget must be a number greater than 0.</p>}

          <div className="summary">
            <p>Spent: <b>{formatPeso(spent)}</b></p>
            <p>Remaining: <b className={remainingClass}>{remainingText}</b></p>
          </div>

          <div className="bar">
            <div className={barClass} style={{ width: percent + "%" }}></div>
          </div>
          <p className="status">{status}</p>

          <ul className="cat-totals">
            {CATEGORIES.map((category) => (
              <li key={category}>{category}: {formatPeso(getCategoryTotal(category))}</li>
            ))}
          </ul>
        </div>

        <ExpenseForm categories={CATEGORIES} onAdd={addExpense} />
      </div>

      <div className="expenses">
        <label htmlFor="filter">Show category</label>
        <select id="filter" value={filter} onChange={(event) => setFilter(event.target.value)}>
          <option value="All">All</option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>

        {expenseList}
      </div>
    </div>
  );
}

export default BudgetPlanner;