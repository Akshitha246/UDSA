const donationForm = document.getElementById("donationForm");
const donationTable = document.querySelector("#donationTable tbody");

// Store data temporarily in localStorage
let donations = JSON.parse(localStorage.getItem("donations")) || [];

function renderDonations() {
  donationTable.innerHTML = "";
  donations.forEach((donation, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${donation.donorName}</td>
      <td>${donation.foodItem}</td>
      <td>${donation.quantity}</td>
      <td>${donation.location}</td>
    `;
    donationTable.appendChild(row);
  });
}

donationForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const donation = {
    donorName: document.getElementById("donorName").value,
    foodItem: document.getElementById("foodItem").value,
    quantity: document.getElementById("quantity").value,
    location: document.getElementById("location").value,
  };

  donations.push(donation);
  localStorage.setItem("donations", JSON.stringify(donations));
  renderDonations();

  donationForm.reset();
  alert("Thank you for donating!");
});

renderDonations();
