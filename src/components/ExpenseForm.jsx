import { useState } from "react";

function ExpenseForm(props) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const [nameError, setNameError] = useState("");
  const [amountError, setAmountError] = useState("");
  const [categoryError, setCategoryError] = useState("");
  const [message, setMessage] = useState("");

  // Runs when "Add expense" button is clicked
  function handleSubmit(event) {
    event.preventDefault();

    let isValid = true;
    const amountNumber = Number(amount); // turn the text into a number

    if (name.trim().length < 3) {
      setNameError("Enter at least 3 characters.");
      isValid = false;
    } else {
      setNameError("");
    }

    if (amount === "") {
      setAmountError("Amount is required.");
      isValid = false;
    } else if (isNaN(amountNumber) || amountNumber <= 0) {
      setAmountError("Amount must be more than 0.");
      isValid = false;
    } else if (amountNumber > 1000000) {
      setAmountError("Amount is too large.");
      isValid = false;
    } else {
      setAmountError("");
    }

    if (category === "") {
      setCategoryError("Choose a category.");
      isValid = false;
    } else {
      setCategoryError("");
    }

    if (isValid === false) {
      setMessage("");
      return;
    }

    props.onAdd(name.trim(), amountNumber, category);
    setMessage("Added " + name.trim() + " to " + category + ".");

    // Clear the form
    setName("");
    setAmount("");
    setCategory("");
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit} noValidate>
      <h3>Add an expense</h3>

      <label className="first-label" htmlFor="exp-name">What did you buy?</label>
      <input id="exp-name" type="text" value={name} onChange={(event) => setName(event.target.value)} />
      {nameError && <p className="error">{nameError}</p>}

      <label htmlFor="exp-amount">Amount (₱)</label>
      <input id="exp-amount" type="number" value={amount} onChange={(event) => setAmount(event.target.value)} />
      {amountError && <p className="error">{amountError}</p>}

      <label htmlFor="exp-cat">Category</label>
      <select id="exp-cat" value={category} onChange={(event) => setCategory(event.target.value)}>
        <option value="">-- Choose --</option>
        {props.categories.map((item) => (
          <option key={item} value={item}>{item}</option>
        ))}
      </select>
      {categoryError && <p className="error">{categoryError}</p>}

      <button className="btn" type="submit">Add expense</button>
      {message && <p className="success">{message}</p>}
      <p className="note">(<i>Entries disappear when you refresh.</i>)</p>
    </form>
  );
}

export default ExpenseForm;