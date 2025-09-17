// Get references to the DOM elements (form, inputs, list, and balance display)
const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const transactionList = document.getElementById("transaction-list");
const balanceEl = document.getElementById("balance");

// Create an empty array to store all transactions (income/expenses)
let transactions = [];

// Function to calculate and update the total balance
function updateBalance() {
  // Create an array of just the amounts from the transactions
  const amounts = transactions.map((tx) => tx.amount);

  // Use reduce to calculate the total of all amounts
  const total = amounts.reduce((acc, val) => acc + val, 0).toFixed(2);

  // Update the balance element in the UI
  balanceEl.innerText = `Balance: Rs. ${total}`;
}

// Function to add a transaction to the list in the UI
function renderTransaction(transaction) {
  // Create a new list item element
  const li = document.createElement("li");

  // Set the inner HTML of the list item
  li.innerHTML = `
    ${transaction.description}
    <span>Rs. ${transaction.amount}</span>
    <button onclick="removeTransaction(${transaction.id})" style="margin-left:10px;color:red;">X</button>
  `;

  // Append the new list item to the transaction list
  transactionList.appendChild(li);
}

// Function to remove a transaction by its ID
function removeTransaction(id) {
  // Filter out the transaction that matches the ID
  transactions = transactions.filter((tx) => tx.id !== id);

  // Re-render the transaction list and balance
  init();
}

// Function to initialize or re-render the UI
function init() {
  // Clear the current transaction list in the UI
  transactionList.innerHTML = "";

  // Loop through each transaction and render it
  transactions.forEach(renderTransaction);

  // Update the balance
  updateBalance();
}

// Add a submit event listener to the form
form.addEventListener("submit", function (e) {
  // Prevent the form from submitting and refreshing the page
  e.preventDefault();

  // Get and trim the values from the input fields
  const description = descriptionInput.value.trim();
  const amount = parseFloat(amountInput.value.trim());

  // If either field is empty or amount is not a number, exit the function
  if (description === "" || isNaN(amount)) return;

  // Create a new transaction object with a unique ID
  const transaction = {
    id: Date.now(), // unique timestamp as ID
    description, // the description entered by user
    amount, // the amount entered by user
  };

  // Add the transaction to the array
  transactions.push(transaction);

  // Render the transaction in the list
  renderTransaction(transaction);

  // Update the total balance
  updateBalance();

  // Clear the form inputs for the next entry
  descriptionInput.value = "";
  amountInput.value = "";
});

// Call init once when the app starts to initialize everything
init();
