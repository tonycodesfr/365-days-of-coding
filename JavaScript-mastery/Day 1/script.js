const addExpense = document.getElementById("add-expense");
const EditExpense = document.getElementById("edit-expense");
const popup = document.querySelector(".popup");
const closeButton = document.querySelector(".close-btn")

addExpense.addEventListener("click", () => {
   popup.classList.remove("hidden-popup");

})

closeButton.addEventListener("click", () => {
    popup.classList.add("hidden-popup");
})