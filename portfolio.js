const day = new Date().getDay();
//const day = 2;
const dailyMessage = document.getElementById("daily-message");

let message;

if (day === 0) {
  message = "It's Sunday! Have fun!";
} else if (day === 1) {
  message = "It's Monday! A new week begins.";
} else if (day === 2) {
  message = "It's Tuesday. I have Web Design today.";
} else if (day === 3) {
  message = "It's Wednesday. Time for other classes.";
} else if (day === 4) {
  message = "It's Thursday. I have Web Design again today.";
} else if (day === 5) {
  message = "It's Friday! The weekend is almost here.";
} else {
  message = "It's Saturday! Enjoy my weekend!";
}

dailyMessage.textContent = message;

const logo = document.getElementById("portfolio-logo");

if (day === 2 || day === 4) {
  logo.classList.add("class-day");
}

const colorModeButton = document.querySelector("#color-mode-button");

function toggleColorMode() {
  const isDark = document.body.classList.toggle("dark-mode");

  colorModeButton.setAttribute("aria-pressed", isDark);
}

colorModeButton.addEventListener("click", toggleColorMode);