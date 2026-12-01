const form = document.getElementById("registrationForm");
const name = document.getElementById("studentName");
const email = document.getElementById("email");
const mobile = document.getElementById("mobile");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const course = document.getElementById("course");
const success = document.getElementById("successMessage");

function showError(id, message) {
  document.getElementById(id).textContent = message;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  document.querySelectorAll(".error").forEach(e => e.textContent = "");
  success.textContent = "";
  let valid = true;

  if (name.value.trim() === "") {
    showError("nameError", "Enter your name.");
    valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    showError("emailError", "Enter a valid email.");
    valid = false;
  }
  if (!/^\d{10}$/.test(mobile.value.trim())) {
    showError("mobileError", "Enter exactly 10 digits.");
    valid = false;
  }
  if (password.value.length < 8) {
    showError("passwordError", "Password must have 8 characters.");
    valid = false;
  }
  if (password.value !== confirmPassword.value) {
    showError("confirmPasswordError", "Passwords do not match.");
    valid = false;
  }
  if (!document.querySelector('input[name="gender"]:checked')) {
    showError("genderError", "Select your gender.");
    valid = false;
  }
  if (course.value === "") {
    showError("courseError", "Select your course.");
    valid = false;
  }

  if (valid) {
    success.textContent = "Registration successful!";
    form.reset();
  }
});
