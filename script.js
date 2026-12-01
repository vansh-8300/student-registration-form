// Get the form and input elements.
const form = document.getElementById("registrationForm");
const name = document.getElementById("studentName");
const email = document.getElementById("email");
const mobile = document.getElementById("mobile");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const course = document.getElementById("course");
const success = document.getElementById("successMessage");

// Display an error message beside a field.
function showError(id, message) {
  document.getElementById(id).textContent = message;
}

// Validate the form when Submit is clicked.
form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Clear old error and success messages.
  document.querySelectorAll(".error").forEach(function (item) {
    item.textContent = "";
  });
  success.textContent = "";

  let valid = true;

  // Check student name.
  if (name.value.trim() === "") {
    showError("nameError", "Please enter your name.");
    valid = false;
  }

  // Check email format.
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    showError("emailError", "Please enter a valid email address.");
    valid = false;
  }

  // Check for exactly 10 digits.
  if (!/^\d{10}$/.test(mobile.value.trim())) {
    showError("mobileError", "Mobile number must contain exactly 10 digits.");
    valid = false;
  }

  // Password must contain at least 8 characters.
  if (password.value.length < 8) {
    showError("passwordError", "Password must be at least 8 characters.");
    valid = false;
  }

  // Both passwords must match.
  if (password.value !== confirmPassword.value) {
    showError("confirmPasswordError", "Passwords do not match.");
    valid = false;
  }

  // Check that a gender is selected.
  if (!document.querySelector('input[name="gender"]:checked')) {
    showError("genderError", "Please select your gender.");
    valid = false;
  }

  // Check that a course is selected.
  if (course.value === "") {
    showError("courseError", "Please select a course.");
    valid = false;
  }

  // Show success only when every check passes.
  if (valid) {
    success.textContent = "Registration successful!";
    form.reset();
  }
});
