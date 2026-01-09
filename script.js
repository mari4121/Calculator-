const display = document.getElementById("display");
const buttons = document.getElementById("buttons");

// Event delegation: single event listener
buttons.addEventListener("click", (event) => {
  const target = event.target;

  if (!target.matches("button")) return;

  const value = target.dataset.value;
  const action = target.dataset.action;

  if (value) {
    display.value += value;
  }

  if (action === "clear") {
    display.value = "";
  }

  if (action === "calculate") {
    try {
      // eval() used for learning purposes only
      display.value = eval(display.value);
    } catch (error) {
      display.value = "Error";
    }
  }
});
