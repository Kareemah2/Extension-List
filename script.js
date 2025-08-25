// ================================
// THEME SWITCH (Dark/Light Mode)
// ================================

// Check localStorage for saved theme preference
let lightmode = localStorage.getItem("lightmode");
const themeSwitch = document.getElementById("theme-switch");

// If lightmode was active last time, apply it now
if (lightmode === "active") {
  document.body.classList.add("lightmode");
}

// When theme switch button is clicked
themeSwitch.addEventListener("click", () => {
  // Toggle the 'lightmode' class on body
  document.body.classList.toggle("lightmode");

  // Save the current mode in localStorage
  if (document.body.classList.contains("lightmode")) {
    localStorage.setItem("lightmode", "active");
  } else {
    localStorage.setItem("lightmode", null);
  }
});


// ================================
// 🗑 REMOVE BUTTON with Confirmation Modal
// ================================

// Select modal elements
const modal = document.getElementById("confirm-modal");
const cancelBtn = document.getElementById("cancel-btn");
const confirmBtn = document.getElementById("confirm-btn");

let cardToRemove = null; // store the card pending removal

// Attach event listeners to remove buttons
document.querySelectorAll(".ext-remove-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    // Save the card that will be removed
    cardToRemove = btn.closest(".ext-list-content");
    // Show modal
    modal.classList.remove("hidden");
  });
});

// Cancel removal
cancelBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
  cardToRemove = null;
});

// Confirm removal
confirmBtn.addEventListener("click", () => {
  if (cardToRemove) {
    cardToRemove.remove();
    cardToRemove = null;
  }
  modal.classList.add("hidden");
});




// ================================
// 🔍 FILTER BUTTONS (All / Active / Inactive)
// ================================

const filters = document.querySelectorAll(".filter");

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    // Remove 'active' highlight from previously selected button
    document.querySelector(".filter.active").classList.remove("active");

    // Highlight the clicked button
    filter.classList.add("active");

    // Get the filter type (all, active, inactive)
    const type = filter.textContent.toLowerCase();

    // Loop through all extension cards
    document.querySelectorAll(".ext-list-content").forEach((card) => {
      if (type === "all") {
        // Show all cards
        card.style.display = "flex";
      } else if (type === "active") {
        // Show only active cards
        card.style.display = card.classList.contains("active")
          ? "flex"
          : "none";
      } else {
        // Show only inactive cards
        card.style.display = card.classList.contains("inactive")
          ? "flex"
          : "none";
      }
    });
  });
});


// ================================
// 🎚 TOGGLE SWITCH (Card ON/OFF)
// ================================

// Find all toggle switches
document.querySelectorAll(".switch input").forEach((toggle) => {
  toggle.addEventListener("change", () => {
    // Get the card that contains the switch
    const card = toggle.closest(".ext-list-content");

    // If checked → mark as active, otherwise inactive
    if (toggle.checked) {
      card.classList.add("active");
      card.classList.remove("inactive");
    } else {
      card.classList.add("inactive");
      card.classList.remove("active");
    }
  });
});
