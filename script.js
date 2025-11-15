const form = document.getElementById("transaction-form");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const list = document.getElementById("transaction-list");

const incomeDisplay = document.getElementById("income");
const expenseDisplay = document.getElementById("expense");
const balanceDisplay = document.getElementById("balance");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateLocalStorage() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const transaction = {
        id: Date.now(),
        title: titleInput.value,
        amount: Number(amountInput.value),
        category: categoryInput.value
    };

    transactions.push(transaction);
    updateLocalStorage();
    renderTransactions();
    form.reset();
});

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    updateLocalStorage();
    renderTransactions();
}

function renderTransactions() {
    list.innerHTML = "";
    let income = 0;
    let expense = 0;

    transactions.forEach(t => {
        const li = document.createElement("li");
        li.classList.add("transaction");

        let amount = Number(t.amount);

        // FIXED LOGIC: Income vs Expense
        const isIncome = amount > 0;
        const isExpense = amount < 0;

        if (isIncome) {
            li.classList.add("income-border");
            income += amount;
        } else {
            li.classList.add("expense-border");
            expense += Math.abs(amount);
        }

        li.innerHTML = `
            <span><strong>${t.title}</strong> • ${t.category}</span>
            <span>₹${amount}</span>
            <button class="delete-btn" onclick="deleteTransaction(${t.id})">Delete</button>
        `;

        list.appendChild(li);
    });

    incomeDisplay.textContent = "₹" + income;
    expenseDisplay.textContent = "₹" + expense;
    balanceDisplay.textContent = "₹" + (income - expense);
}

renderTransactions();
