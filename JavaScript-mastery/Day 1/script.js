const addExpense = document.getElementById("add-expense");
const EditExpense = document.getElementById("edit-expense");
const popup = document.querySelector(".popup");
const closeButton = document.querySelector(".close-btn");
const NewExpenseName = document.getElementById("new-expense-name");
const NewExpenseAmount = document.getElementById("new-expense-amount");
const NewExpenseCategory = document.getElementById("new-expense-category");
const submitNewEntry = document.getElementById("submit-new-entry");
const table = document.getElementById("table-expense");

const expenses = [];
    // const expenses = [{id: 1, name: lexus, amount: 40mil, category: transport}]
    // Use this above method to save the data inside and then just loop through the id's to display each data and target a particular one to edit or delete.

addExpense.addEventListener("click", () => {
   popup.classList.remove("hidden-popup");

});


    closeButton.addEventListener("click", () => {
    popup.classList.add("hidden-popup");
});


let counter = 1

submitNewEntry.addEventListener("click", () => {

        const newName = NewExpenseName.value;
        const newAmount = NewExpenseAmount.value;
        const newCategory = NewExpenseCategory.value;


        expenses.push({id: counter, expenseName: newName, expenseAmount: newAmount, expenseCategory: newCategory});

        console.log(expenses[1].id);
        counter++

        // Find out how to display each expense based on its id in the table


        // Find out how to choose and select a particular object in the array
        // Write the markup and style to select a particular id by tapping on edit and choosing an id
        // Write the calculate total button


        // The code below can not work because i can not just append the data to the table, i need to be able to control and manage each of the data, so the table data has to pull from the expenses array so i can easily edit the data there. So the data that will be appended will have to be pulled from the expenses array and it has to be added with its id so i can control them.

    const newRow = document.createElement("tr");

    
    const newTableCategory = document.createElement("td");
    newItem.textContent = expenses;
    
    const newAmount = document.createElement("td");
    newAmount.textContent = NewAmount;
    
    const newItem = document.createElement("td");
    newItem.textContent = NewName;
   

    newRow.appendChild(newItem);
    newRow.appendChild(newAmount);
    newRow.appendChild(newCategory);

    table.appendChild(newRow);

     popup.classList.add("hidden-popup");

});

// Ask user for 3 inputs
// Save user inputs in an array
// print the users input in the terminal