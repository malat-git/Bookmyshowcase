let eventDrop = document.getElementById("eventType");
let ticketInput = document.getElementById("ticketCount");
let totalCost = document.getElementById("cost");
function showTotal() {
let price = Number(eventDrop.value);
let count = Number(ticketInput.value);
if (price > 0 && count > 0) {
totalCost.textContent = "Total Cost: ₹" + (price * count);
 } 
else {
 totalCost.textContent = "Total Cost: ₹0";
    }
}
eventDrop.addEventListener("change", showTotal);
ticketInput.addEventListener("input", showTotal);
document.getElementById("bookForm").addEventListener("submit", function(e) {
    e.preventDefault();
    window.location.href = "confirmationn.html";
});
