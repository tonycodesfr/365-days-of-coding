const addExpense = document.getElementById("add-expense");
const EditExpense = document.getElementById("edit-expense");
const popup = document.querySelector(".popup");
const closeButton = document.querySelector(".close-btn");
const NewExpenseName = document.getElementById("new-expense-name");
const NewExpenseAmount = document.getElementById("new-expense-amount");
const NewExpenseCategory = document.getElementById("new-expense-category");
const submitNewEntry = document.getElementById("submit-new-entry");
const table = document.getElementById("table-expense");


addExpense.addEventListener("click", () => {
   popup.classList.remove("hidden-popup");

});


    closeButton.addEventListener("click", () => {
    popup.classList.add("hidden-popup");
});


submitNewEntry.addEventListener("click", () => {

    const NewName = NewExpenseName.value;
    const NewAmount = NewExpenseAmount.value;
    const NewCategory = NewExpenseCategory.value;

    console.log(NewCategory);

    const newRow = document.createElement("tr");

    const newItem = document.createElement("td");
    newItem.textContent = NewName;

    
    const newAmount = document.createElement("td");
    newAmount.textContent = NewAmount;

   
    const newCategory = document.createElement("td");
    newItem.textContent = NewCategory;

    newRow.appendChild(newItem);
    newRow.appendChild(newAmount);
    newRow.appendChild(newCategory);

    table.appendChild(newRow);

     popup.classList.add("hidden-popup");

});