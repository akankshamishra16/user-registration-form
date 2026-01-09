const form = document.getElementById("registerForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");

  clearErrors();

  let isValid = true;

  // Username required
  if (username.value.trim() === "") {
    showError(username, "Username is required");
    isValid = false;
  }

  // Email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.value.match(emailPattern)) {
    showError(email, "Enter a valid email address");
    isValid = false;
  }

  // Password rules
  if (password.value.length < 6) {
    showError(password, "Password must be at least 6 characters");
    isValid = false;
  }

  // Password matching
  if (password.value !== confirmPassword.value) {
    showError(confirmPassword, "Passwords do not match");
    isValid = false;
  }

  // Success
  if (isValid) {
    alert("Registration Successful!");
    form.reset();
  }
});

// Show error message
function showError(input, message) {
  const errorElement = input.nextElementSibling;
  errorElement.textContent = message;
}

// Clear all errors
function clearErrors() {
  const errors = document.querySelectorAll(".error");
  errors.forEach(error => error.textContent = "");
}
