function register() {
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value.trim();

  if (!email || !password) {
    showMessage("Enter valid email and password to register.");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    showMessage("Email already registered. Please login.");
    return;
  }

  users.push({ email, password });
  localStorage.setItem("users", JSON.stringify(users));
  showMessage("Registration successful! Please login.", true);
}

function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const matched = users.find(u => u.email === email && u.password === password);

  if (matched) {
    localStorage.setItem("loggedInUser", JSON.stringify(matched));
    window.location.href = "index.html";
  } else {
    showMessage("Invalid email or password.");
  }
}

function showMessage(msg, success = false) {
  const el = document.getElementById("message");
  el.innerText = msg;
  el.style.color = success ? "green" : "red";
}
