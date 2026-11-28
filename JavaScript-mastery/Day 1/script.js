const addExpense = document.getElementById("add-expense");
const EditExpense = document.getElementById("edit-expense");
const popup = document.querySelector(".popup");
const closeButton = document.querySelector(".close-btn");
const NewExpenseName = document.getElementById("new-expense-name");
const NewExpenseAmount = document.getElementById("new-expense-amount");
const NewExpenseCategory = document.getElementById("new-expense-category");
const submitNewEntry = document.getElementById("submit-new-entry");
const table = document.getElementById("table-expense");
const editPopUP = document.querySelector(".edit-popup");
const closeEditButton = document.querySelector(".close-edit-button");
const editEntryBtn = document.querySelector(".edit-expense-submit-button");
const editEntryId = document.querySelector(".expenseId");

const expenses = [];
    // const expenses = [{id: 1, name: lexus, amount: 40mil, category: transport}]
    // Use this above method to save the data inside and then just loop through the id's to display each data and target a particular one to edit or delete.

addExpense.addEventListener("click", () => {
   popup.classList.remove("hidden-popup");

});

closeButton.addEventListener("click", () => {
popup.classList.add("hidden-popup");
});

EditExpense.addEventListener("click",  () => {
    editPopUP.classList.remove("edit-popup");
});

closeEditButton.addEventListener("click", () => {
    editPopUP.classList.add("edit-popup");
    editEntryId.value = "";
});





let counter = 0;

submitNewEntry.addEventListener("click", () => {

    const newName = NewExpenseName.value;
    const newAmount = NewExpenseAmount.value;
    const newCategory = NewExpenseCategory.value;


    expenses.push({id: counter, expenseName: newName, expenseAmount: newAmount, expenseCategory: newCategory});

    // console.log(expenses[counter].expenseName);

    const newRow = document.createElement("tr");
    newRow.classList.add(`row${counter}`);

    const rowId = document.createElement("td");
    rowId.textContent = counter;

    const newTableName = document.createElement("td");
    newTableName.textContent = expenses[counter].expenseName;
    
    const NewTableAmount = document.createElement("td");
    NewTableAmount.textContent = expenses[counter].expenseAmount;
    
    const newTableCategory = document.createElement("td");
    newTableCategory.textContent = expenses[counter].expenseCategory;
   
    counter++

    newRow.appendChild(rowId);
    newRow.appendChild(newTableName);
    newRow.appendChild(NewTableAmount);
    newRow.appendChild(newTableCategory);

    table.appendChild(newRow);  

    NewExpenseName.value = "";
    NewExpenseAmount.value = "";
    NewExpenseCategory.value = "";


     popup.classList.add("hidden-popup");

});

editEntryBtn.addEventListener("click", () => {

   const idNumber =  editEntryId.value;
    
    if (expenses[idNumber]) {
        editPopUP.classList.add("edit-popup");
                
        NewExpenseName.value = expenses[idNumber].expenseName;
        NewExpenseAmount.value = expenses[idNumber].expenseAmount;
        NewExpenseCategory.value = expenses[idNumber].expenseCategory;

        popup.classList.remove("hidden-popup");

        expenses[idNumber].expenseName = NewExpenseName.value;
        expenses[idNumber].expenseAmount = NewExpenseAmount.value;
        expenses[idNumber].expenseCategory = NewExpenseCategory.value;


    } else {
        alert("There is no expense with this id number!");
    }
});

