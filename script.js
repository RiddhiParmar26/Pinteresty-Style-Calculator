const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");
const clickSound = document.getElementById("clickSound");

let expression = "";

// Function to update display
function updateDisplay() {
    display.value = expression || "0";
}

// Button Click
buttons.forEach(button => {
    button.addEventListener("click", () => {

        clickSound.currentTime = 0;
        clickSound.play()

        const ripple = document.createElement("span");
        ripple.classList.add("ripple");
        button.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 500);

        const value = button.innerText;

        switch (value) {

            case "AC":
                expression = "";
                break;

            case "⌫":
                expression = expression.slice(0, -1);
                break;

            case "=":
                try {
                    let result = expression
                        .replace(/×/g, "*")
                        .replace(/÷/g, "/");

                    expression = eval(result).toString();
                } catch {
                    expression = "";
                    display.value = "Error";
                    return;
                }
                break;

            default:
                expression += value;
        }

        updateDisplay();
    });
});

// Keyboard Support
document.addEventListener("keydown", (e) => {

    const key = e.key;

    if ("0123456789+-*/.%".includes(key)) {
        expression += key;
        updateDisplay();
    }

    if (key === "Enter") {
        e.preventDefault();

        try {
            expression = eval(expression).toString();
        } catch {
            expression = "";
            display.value = "Error";
            return;
        }

        updateDisplay();
    }

    if (key === "Backspace") {
        expression = expression.slice(0, -1);
        updateDisplay();
    }

    if (key === "Escape") {
        expression = "";
        updateDisplay();
    }
});

// Initial Display
updateDisplay();

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").classList.add("loader-hide");

    }, 1200);

});

/* ==========================
   4 THEME SWITCHER
========================== */

const themeButtons = document.querySelectorAll(".theme");

// Load saved theme
const savedTheme = localStorage.getItem("theme") || "lavender";

document.body.classList.add(savedTheme);

themeButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove old themes
        document.body.classList.remove(
            "lavender",
            "pink",
            "mint",
            "blue"
        );

        // Add selected theme
        const selectedTheme = button.dataset.theme;
        document.body.classList.add(selectedTheme);

        // Save theme
        localStorage.setItem("theme", selectedTheme);

    });

});