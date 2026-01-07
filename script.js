let count = 0;

// Select elements
const counterDisplay = document.getElementById("counter");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

// Update counter display
function updateCounter() {
    counterDisplay.textContent = count;

    if (count > 0) {
        counterDisplay.style.color = "#4caf50";
    } else if (count < 0) {
        counterDisplay.style.color = "#f44336";
    } else {
        counterDisplay.style.color = "#667eea";
    }
    }

    // Increase
    increaseBtn.addEventListener("click", () => {
    count++;
    updateCounter();
    });

    // Decrease
    decreaseBtn.addEventListener("click", () => {
    count--;
    updateCounter();
    });

    // Reset
    resetBtn.addEventListener("click", () => {
    count = 0;
    updateCounter();
});
