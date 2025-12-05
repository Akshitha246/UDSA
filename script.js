// ================== DOM ELEMENTS ==================
const form = document.getElementById("donationForm");
const tableBody = document.querySelector("#donationTable tbody");
const searchBox = document.getElementById("searchBox");
const filterLocation = document.getElementById("filterLocation");
const themeToggle = document.getElementById("themeToggle");
const usernameInput = document.getElementById("username");
const loginBtn = document.getElementById("loginBtn");
const downloadBtn = document.getElementById("downloadBtn");
const toast = document.getElementById("toast");

// Stats elements
const totalDonations = document.getElementById("totalDonations");
const totalDonors = document.getElementById("totalDonors");
const activeDonations = document.getElementById("activeDonations");

// ================== INITIALIZATION ==================
let currentUser = localStorage.getItem("currentUser") || "";
let donations = JSON.parse(localStorage.getItem("donations")) || [];

// Load theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

// Load user
if (currentUser) {
  usernameInput.value = currentUser;
  loginBtn.textContent = "Logout";
}

// ================== UTILITY FUNCTIONS ==================
function showToast(message, type = "info") {
  toast.textContent = message;
  toast.className = `show ${type}`;
  setTimeout(() => (toast.className = ""), 2500);
}

function saveData() {
  localStorage.setItem("donations", JSON.stringify(donations));
}

function renderTable(data = donations) {
  tableBody.innerHTML = "";
  const userDonations = currentUser
    ? data.filter((d) => d.donor === currentUser)
    : data;

  if (userDonations.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="6">No donations available</td></tr>`;
    return;
  }

  userDonations.forEach((d, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${d.donor}</td>
      <td>${d.item}</td>
      <td>${d.qty}</td>
      <td>${d.loc}</td>
      <td>${d.time}</td>
      <td><button class="collect-btn" data-index="${index}">✅ Collected</button></td>
    `;
    tableBody.appendChild(row);
  });

  updateStats();
  populateLocationFilter();
}

// ================== EVENTS ==================

// Theme toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const theme = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
});

// Login / Logout
loginBtn.addEventListener("click", () => {
  const username = usernameInput.value.trim();
  if (!currentUser && username) {
    currentUser = username;
    localStorage.setItem("currentUser", username);
    loginBtn.textContent = "Logout";
    showToast(`Welcome, ${username}!`, "success");
  } else {
    localStorage.removeItem("currentUser");
    currentUser = "";
    usernameInput.value = "";
    loginBtn.textContent = "Login";
    showToast("Logged out successfully.", "info");
  }
  renderTable();
});

// Add Donation
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentUser) return showToast("Please log in to add donations!", "error");

  const item = document.getElementById("foodItem").value.trim();
  const qty = document.getElementById("quantity").value.trim();
  const loc = document.getElementById("location").value.trim();

  if (!item || !qty || !loc) return showToast("Please fill in all fields!", "error");

  const donation = {
    donor: currentUser,
    item,
    qty,
    loc,
    time: new Date().toLocaleString(),
  };

  donations.push(donation);
  saveData();
  renderTable();
  form.reset();
  showToast("Donation added successfully!", "success");
});

// Collect Donation
tableBody.addEventListener("click", (e) => {
  if (e.target.classList.contains("collect-btn")) {
    const index = e.target.dataset.index;
    donations.splice(index, 1);
    saveData();
    renderTable();
    showToast("Donation marked as collected!", "success");
  }
});

// Search filter
searchBox.addEventListener("input", () => {
  const query = searchBox.value.toLowerCase();
  const filtered = donations.filter(
    (d) =>
      d.donor.toLowerCase().includes(query) ||
      d.item.toLowerCase().includes(query)
  );
  renderTable(filtered);
});

// Location filter
filterLocation.addEventListener("change", () => {
  const loc = filterLocation.value;
  const filtered = loc
    ? donations.filter((d) => d.loc === loc)
    : donations;
  renderTable(filtered);
});

// Export CSV
downloadBtn.addEventListener("click", () => {
  if (donations.length === 0) return showToast("No data to export!", "error");

  const csvContent = [
    ["Donor", "Food Item", "Quantity", "Location", "Time"].join(","),
    ...donations.map((d) =>
      [d.donor, d.item, d.qty, d.loc, d.time].map((v) => `"${v}"`).join(",")
    ),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "food_donations.csv";
  a.click();
  URL.revokeObjectURL(url);
  showToast("CSV exported successfully!", "success");
});

// ================== DASHBOARD FUNCTIONS ==================
function updateStats() {
  totalDonations.textContent = donations.length;
  const donors = new Set(donations.map((d) => d.donor));
  totalDonors.textContent = donors.size;
  activeDonations.textContent = donations.length;
}

function populateLocationFilter() {
  const locations = [...new Set(donations.map((d) => d.loc))];
  filterLocation.innerHTML = `<option value="">All Locations</option>`;
  locations.forEach((loc) => {
    const opt = document.createElement("option");
    opt.value = loc;
    opt.textContent = loc;
    filterLocation.appendChild(opt);
  });
}

// ================== INIT ==================
renderTable();
