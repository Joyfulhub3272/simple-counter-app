// Counter starts at 0
let count = 0;

// Get the display and buttons
const display = document.getElementById("display");
const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");

// Function to update the displayed number
function updateDisplay() {
    display.textContent = count;
}

// Increase counter
increaseBtn.addEventListener("click", function () {
    count++;
    updateDisplay();
});

// Decrease counter
decreaseBtn.addEventListener("click", function () {
    count--;
    updateDisplay();
});

// Reset counter
resetBtn.addEventListener("click", function () {
    count = 0;
    updateDisplay();
});

// Display the initial value
updateDisplay();