let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const description = document.getElementById("description");
const amount = document.getElementById("amount");
const category = document.getElementById("category");

const incomeBtn = document.getElementById("incomeBtn");
const expenseBtn = document.getElementById("expenseBtn");

const transactionList = document.getElementById("transactionList");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");


// Add transaction
function addTransaction(type) {

    if (description.value === "" || amount.value === "") {
        alert("Please fill all fields");
        return;
    }

    let transaction = {
        id: Date.now(),
        description: description.value,
        amount: Number(amount.value),
        category: category.value,
        type: type
    };

    transactions.push(transaction);

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    description.value = "";
    amount.value = "";

    displayTransactions();
}


// Display transaction history
function displayTransactions() {

    transactionList.innerHTML = "";

    transactions.forEach((transaction) => {

        let li = document.createElement("li");

        li.innerHTML = `
            ${transaction.description}
            | ₹${transaction.amount}
            | ${transaction.category}
            | ${transaction.type}

            <button onclick="deleteTransaction(${transaction.id})">
                Delete
            </button>
        `;

        transactionList.appendChild(li);
    });

    updateSummary();
}


// Calculate balance
function updateSummary() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((transaction) => {

        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        }
        else {
            totalExpense += transaction.amount;
        }

    });

    income.innerText = `₹${totalIncome}`;
    expense.innerText = `₹${totalExpense}`;
    balance.innerText = `₹${totalIncome - totalExpense}`;
}


// Delete transaction
function deleteTransaction(id) {

    transactions = transactions.filter((transaction) => {
        return transaction.id !== id;
    });

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    displayTransactions();
}


// Event listeners
incomeBtn.addEventListener("click", () => {
    addTransaction("income");
});

expenseBtn.addEventListener("click", () => {
    addTransaction("expense");
});


// Initial load
displayTransactions();