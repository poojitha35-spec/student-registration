
// Get HTML elements
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const courseInput = document.getElementById("course");

const liveName = document.getElementById("liveName");
const lastKey = document.getElementById("lastKey");
const button = document.getElementById("registerBtn");
const form = document.getElementById("registrationForm");

const message = document.getElementById("message");
const error = document.getElementById("error");

// 1. Input Event
nameInput.addEventListener("input", function() {
    liveName.textContent = "Hello, " + nameInput.value;
});

// 2. Mouseover Event
button.addEventListener("mouseover", function() {
    button.style.backgroundColor = "#ff7eb3";
});

// 3. Mouseout Event
button.addEventListener("mouseout", function() {
    button.style.backgroundColor = "#667eea";
});

// 4. Keydown Event
document.addEventListener("keydown", function(event) {
    lastKey.textContent = "Last key pressed: " + event.key;
});

// 5. Submit Event
form.addEventListener("submit", function(event) {

    event.preventDefault();

    message.textContent = "";
    error.textContent = "";

    // Validation
    if (
        nameInput.value.trim() === "" ||
        emailInput.value.trim() === "" ||
        phoneInput.value.trim() === "" ||
        courseInput.value === ""
    ) {
        error.textContent = "Please fill in all required fields!";
        return;
    }

    // Success message
    message.textContent = "🎉 Registration Successful!";

    form.reset();
    liveName.textContent = "";
});
