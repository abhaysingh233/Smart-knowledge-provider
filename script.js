// Redirect if not logged in
const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
if (!currentUser) {
  alert("Please login to access the dashboard.");
  window.location.href = "login.html";
}


let knowledgeData = JSON.parse(localStorage.getItem("knowledge")) || [];
let currentPage = 1;
const perPage = 5;

const user = localStorage.getItem("user");

// Initial checks
window.onload = () => {
  if (user) {
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("addSection").style.display = "block";
    document.querySelector(".search-section").style.display = "block";
    document.querySelector(".list-section").style.display = "block";
    document.getElementById("userStatus").innerText = "👤 " + user;
    document.getElementById("logoutBtn").style.display = "inline-block";
    displayKnowledge();
  }
};

function login() {
  const username = document.getElementById("usernameInput").value.trim();
  if (!username) {
    alert("Enter your name to login.");
    return;
  }

  localStorage.setItem("user", username);
  location.reload(); // Refresh to apply UI changes
}

function logout() {
  localStorage.removeItem("user");
  location.reload();
}

function addKnowledge() {
  const title = document.getElementById("title").value.trim();
  const content = document.getElementById("content").value.trim();
  const tags = document.getElementById("tags").value.trim();

  if (!title || !content || !tags) {
    alert("All fields are required!");
    return;
  }

  const entry = {
    title,
    content,
    tags,
    createdAt: new Date().toLocaleString()
  };

  knowledgeData.push(entry);
  localStorage.setItem("knowledge", JSON.stringify(knowledgeData));
  clearForm();
  displayKnowledge();
}

function clearForm() {
  document.getElementById("title").value = "";
  document.getElementById("content").value = "";
  document.getElementById("tags").value = "";
}

function displayKnowledge(page = 1, filter = "") {
  const list = document.getElementById("knowledgeList");
  const pagination = document.getElementById("pagination");

  let filtered = knowledgeData.filter(item =>
    item.title.toLowerCase().includes(filter.toLowerCase()) ||
    item.tags.toLowerCase().includes(filter.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / perPage);
  const start = (page - 1) * perPage;
  const pageItems = filtered.slice(start, start + perPage);

  list.innerHTML = "";
  if (pageItems.length === 0) {
    list.innerHTML = "<p>No articles found.</p>";
  }

  pageItems.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <h3>${item.title}</h3>
      <p><strong>Tags:</strong> ${item.tags}</p>
      <p><strong>Created:</strong> ${item.createdAt}</p>
      <p>${item.content}</p>
    `;
    list.appendChild(div);
  });

  // Pagination buttons
  pagination.innerHTML = "";
  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.innerText = i;
    if (i === page) btn.classList.add("active");
    btn.onclick = () => {
      currentPage = i;
      displayKnowledge(currentPage, document.getElementById("search").value);
    };
    pagination.appendChild(btn);
  }
}

function filterKnowledge() {
  const term = document.getElementById("search").value;
  displayKnowledge(1, term);
}

function toggleTheme() {
  const theme = document.getElementById("theme-style");
  if (theme.getAttribute("href") === "darkmode.css") {
    theme.setAttribute("href", "style.css");
  } else {
    theme.setAttribute("href", "darkmode.css");
  }
}
