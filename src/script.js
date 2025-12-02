const billInput = document.querySelector(".js-bill-input");
const customTipInput = document.querySelector(".js-custom-tip-input");
const peopleInput = document.querySelector(".js-people-input");
const tipAmountOutput = document.querySelector(".js-tip-amount-output");
const totalOutput = document.querySelector(".js-total-output");
const resetButton = document.querySelector(".js-reset-button");
const tipButtons = document.querySelectorAll(".js-tip-button");

let bill = 0;
let tipPercent = 0;
let numberOfPeople = 0;

function calculate() {
  // Ensure bill and people are positive numbers
  if (bill > 0 && numberOfPeople > 0) {
    const tipTotal = bill * tipPercent;
    const totalAmount = bill + tipTotal;
    const tipPerPerson = tipTotal / numberOfPeople;
    const totalPerPerson = totalAmount / numberOfPeople;

    // Update the Display
    tipAmountOutput.textContent = `$${tipPerPerson.toFixed(2)}`;
    totalOutput.textContent = `$${totalPerPerson.toFixed(2)}`;
  } else {
    // Reset outputs if inputs are not valid
    tipAmountOutput.textContent = "$0.00";
    totalOutput.textContent = "$0.00";
  }
}

//Bill Input Listener
billInput.addEventListener("input", (e) => {
  // Ensure non-negative bill
  bill = Math.max(0, parseFloat(e.target.value)) || 0;
  calculate();
});

// People Input Listener
peopleInput.addEventListener("input", (e) => {
  // Ensure non-negative, integer people count
  numberOfPeople = Math.max(0, Math.floor(parseFloat(e.target.value))) || 0;
  calculate();
});

// Preset Tip Button Listener
tipButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    // 1. Clear Custom Input (if a preset is selected)
    customTipInput.value = "";

    // 2. Get the percentage text (e.g., "15%") and convert to decimal (0.15)
    const tipText = e.target.textContent.replace("%", "");
    tipPercent = (parseFloat(tipText) || 0) / 100;

    // Optional: Add/Remove active class styling for visual feedback
    tipButtons.forEach((btn) => btn.classList.remove("active-tip"));
    e.target.classList.add("active-tip");

    calculate();
  });
});

customTipInput.addEventListener("input", (e) => {
  //Clear active state from preset buttons
  tipButtons.forEach((btn) => btn.classList.remove("active-tip"));

  //Get value and convert to decimal percentage
  const customValue = parseFloat(e.target.value);
  tipPercent = (Math.max(0, customValue) || 0) / 100;

  calculate();
});

// Reset Button
resetButton.addEventListener("click", () => {
  bill = 0;
  tipPercent = 0;
  numberOfPeople = 0;

  billInput.value = "";
  peopleInput.value = "";
  customTipInput.value = "";

  tipButtons.forEach((btn) => btn.classList.remove("active-tip"));

  calculate();
});
