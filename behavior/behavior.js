const explanationButton = document.querySelector("#explanation-button");
const explanation = document.querySelector("#explanation");

const fontButton = document.querySelector("#font-button");
const content = document.querySelector(".content-grid");

function showExplanation() {
  explanation.textContent =
    "Lysias builds ethos by presenting Euphiletus as a trusting husband " +
    "and a citizen whose actions follow the law.";
}

function changeTextSize() {
  if (content.style.fontSize === "1.15rem") {
    content.style.fontSize = "1rem";
    fontButton.textContent = "Larger text";
  } else {
    content.style.fontSize = "1.15rem";
    fontButton.textContent = "Reset text size";
  }
}

explanationButton.addEventListener("click", showExplanation);
fontButton.addEventListener("click", changeTextSize);
