const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expensesEl = document.getElementById("expenses");
const transactionList = document.getElementById("transaction-list");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function saveTransactions() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function formatCurrency(value) {
  return `$${value.toFixed(2)}`;
}

function updateSummary() {
  let income = 0;
  let expenses = 0;

  transactions.forEach(transaction => {
    if (transaction.type === "income") {
      income += transaction.amount;
    } else {
      expenses += transaction.amount;
    }
  });

  const balance = income - expenses;

  incomeEl.textContent = formatCurrency(income);
  expensesEl.textContent = formatCurrency(expenses);
  balanceEl.textContent = formatCurrency(balance);
}

function renderTransactions() {
  transactionList.innerHTML = "";

  transactions.forEach((transaction, index) => {
    const li = document.createElement("li");
    li.classList.add("transaction-item", transaction.type);

    li.innerHTML = `
      <span>${transaction.description} - ${formatCurrency(transaction.amount)}</span>
      <button class="delete-btn" onclick="deleteTransaction(${index})">Delete</button>
    `;

    transactionList.appendChild(li);
  });
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  saveTransactions();
  renderTransactions();
  updateSummary();
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const description = descriptionInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const type = typeInput.value;

  if (!description || isNaN(amount) || !type) return;

  const transaction = {
    description,
    amount,
    type
  };

  transactions.push(transaction);
  saveTransactions();
  renderTransactions();
  updateSummary();

  form.reset();
});

renderTransactions();
updateSummary();