// Load users and posts from localStorage
let users = loadFromLocalStorage("users") || [];
let blogPosts = loadFromLocalStorage("posts") || [];
let currentUser = loadFromLocalStorage("currentUser") || null;

// Show dashboard if already logged in
if (currentUser) {
  showDashboard();
}
// function signup() {
//   const username = document.getElementById("signup-username").value.trim();
//   const password = document.getElementById("signup-password").value;

//   // Load users from local storage or default to an empty array
//   let users = JSON.parse(localStorage.getItem("users")) || [];

//   // Check if username already exists (trimmed comparison)
//   const exists = users.some(u => u.username.trim() === username);
//   if (exists) {
//     showError("Username already exists");
//     return;
//   }

//   // Add new user and save back to local storage
//   users.push({ username, password });
//   localStorage.setItem("users", JSON.stringify(users));

//   showError("Signup successful. Please log in.");
// }



function signup() {
  const username = document.getElementById("signup-username").value.trim();
  const password = document.getElementById("signup-password").value;

  // ✅ Check for empty input
  if (!username || !password) {
    showError("Please enter both username and password.");
    return;
  }

  // Load users from local storage
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Check if username already exists
  const exists = users.some(u => u.username.trim() === username);
  if (exists) {
    showError("Username already exists");
    return;
  }

  // Add new user and save back
  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));

  showError("Signup successful. Please log in.");
}











// Login function
// function login() {
//   const username = document.getElementById("login-username").value.trim();
//   const password = document.getElementById("login-password").value;

//   const user = users.find(u => u.username === username && u.password === password);
//   if (!user) {
//     showError("Invalid login credentials");
//     return;
//   }

//   currentUser = username;
//   saveToLocalStorage("currentUser", currentUser);
//   showDashboard();
// }




function login() {
  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value;

  // ✅ Check if fields are empty
  if (!username || !password) {
    showError("Please enter both username and password.");
    return;
  }

  // ✅ Load users from localStorage to ensure it exists
  const users = JSON.parse(localStorage.getItem("users")) || [];

  // ✅ Match credentials
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    showError("Invalid login credentials");
    return;
  }

  // ✅ Success
  currentUser = username;
  saveToLocalStorage("currentUser", currentUser);
  showDashboard();
}













// Logout function
function logout() {
  currentUser = null;
  saveToLocalStorage("currentUser", null);
  location.reload();
}

// Show dashboard UI
function showDashboard() {
  document.getElementById("signup-section").style.display = "none";
  document.getElementById("login-section").style.display = "none";
  document.getElementById("dashboard").style.display = "block";
  document.getElementById("current-user").innerText = currentUser;
  renderPosts();
}

// Add a new post
function addPost() {
  const title = document.getElementById("post-title").value.trim();
  const content = document.getElementById("post-content").value.trim();

  if (!title || !content) {
    showError("Title and content are required");
    return;
  }

  const newPost = {
    id: Date.now(),
    title,
    content,
    author: currentUser,
    timestamp: new Date().toLocaleString()
  };

  blogPosts.push(newPost);
  saveToLocalStorage("posts", blogPosts);
  document.getElementById("post-title").value = "";
  document.getElementById("post-content").value = "";
  renderPosts();
}

// Delete a post
function deletePost(id) {
  blogPosts = blogPosts.filter(post => post.id !== id);
  saveToLocalStorage("posts", blogPosts);
  renderPosts();
}

// Render posts of current user
function renderPosts() {
  const postList = document.getElementById("post-list");
  const posts = blogPosts.filter(post => post.author === currentUser);
  postList.innerHTML = posts.length === 0
    ? "<p>No posts yet.</p>"
    : posts.map(post => `
      <div class="post">
        <h4>${post.title}</h4>
        <p>${post.content}</p>
        <small>${post.timestamp}</small><br/>
        <button onclick="deletePost(${post.id})">Delete</button>
      </div>
    `).join('');
}

// Helpers for localStorage
function saveToLocalStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function loadFromLocalStorage(key) {
  return JSON.parse(localStorage.getItem(key));
}

// Display error messages
function showError(message) {
  document.getElementById("error-msg").innerText = message;
  setTimeout(() => {
    document.getElementById("error-msg").innerText = "";
  }, 3000);
}
// Toggle Dark Mode and remember setting
function toggleDarkMode() {
  const body = document.body;
  body.classList.toggle("dark");
  const isDark = body.classList.contains("dark");
  localStorage.setItem("darkMode", isDark);
  document.getElementById("theme-toggle").innerText = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
}

// Apply saved theme on load
window.addEventListener("DOMContentLoaded", () => {
  const isDark = localStorage.getItem("darkMode") === "true";
  if (isDark) {
    document.body.classList.add("dark");
    document.getElementById("theme-toggle").innerText = "☀️ Light Mode";
  }
});
