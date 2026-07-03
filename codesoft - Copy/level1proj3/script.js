let display = document.getElementById("display");
let buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    let value = button.innerText;

    if (button.classList.contains("number") || button.classList.contains("operator")) {
      display.value += value;
    } else if (button.classList.contains("clear")) {
      display.value = "";
    } else if (button.classList.contains("delete")) {
      display.value = display.value.slice(0, -1);
    } else if (button.classList.contains("equal")) {
      try {
        display.value = eval(display.value);
      } catch {
        display.value = "Error";
      }
    }
  });
});