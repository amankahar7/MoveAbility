// MoveAbility - JavaScript for the website
// This file controls the menu, forms, search, messages and popups.

// Find the main elements that JavaScript will use.
const menuButton = document.getElementById("menuToggle");
const navigation = document.getElementById("navLinks");
const toast = document.getElementById("toast");

// Show a small message at the bottom of the page.
function showMessage(message) {
  toast.textContent = message;
  toast.classList.add("show");

  // Hide the message after 3.5 seconds.
  setTimeout(function () {
    toast.classList.remove("show");
  }, 3500);
}

// -------------------- MOBILE MENU --------------------

// Open or close the menu when the menu button is clicked.
menuButton.addEventListener("click", function () {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.textContent = isOpen ? "×" : "☰";
});

// Close the menu after someone selects a navigation link.
document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

// -------------------- CONTRIBUTION FORM --------------------

const amountButtons = document.querySelectorAll(".amount-btn");
const fundingNote = document.getElementById("fundingNote");
let selectedAmount = "75";

// Change the selected contribution amount.
amountButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // Remove the highlight from all amount buttons.
    amountButtons.forEach(function (item) {
      item.classList.remove("active");
    });

    // Highlight the button that was clicked.
    button.classList.add("active");
    selectedAmount = button.dataset.amount;

    // Show a short note based on the selected amount.
    if (selectedAmount === "75") {
      fundingNote.textContent = "$75 contribution option: help support access to a heavy-duty wheelchair.";
    } else if (selectedAmount === "custom") {
      fundingNote.textContent = "You can discuss your preferred contribution amount with the team.";
    } else {
      fundingNote.textContent = "Your contribution can help with mobility aid and distribution costs.";
    }
  });
});

// Show a confirmation message when the contribution form is submitted.
document.getElementById("supportForm").addEventListener("submit", function (event) {
  event.preventDefault(); // Stop the page from refreshing.

  const name = document.getElementById("sponsorName").value.trim();
  let amount = "a custom amount";

  if (selectedAmount !== "custom") {
    amount = "$" + selectedAmount;
  }

  showMessage("Thank you, " + name + ". You selected " + amount + ". The team can discuss the next steps with you.");
  event.target.reset();

  // Set the amount buttons back to the default selection.
  selectedAmount = "75";
  amountButtons.forEach(function (button) {
    button.classList.toggle("active", button.dataset.amount === "75");
  });
  fundingNote.textContent = "$75 contribution option: help support access to a heavy-duty wheelchair.";
});

// -------------------- FITTING FORM --------------------

// Show a message after the fitting form is submitted.
document.getElementById("fittingForm").addEventListener("submit", function (event) {
  event.preventDefault();
  showMessage("Thank you. Your assessment request is ready for the team to review.");
  event.target.reset();
});

// -------------------- BENEFICIARY SEARCH --------------------

const searchInput = document.getElementById("beneficiarySearch");
const beneficiaryCards = document.querySelectorAll(".beneficiary-card");
const emptyMessage = document.getElementById("emptyState");

// Filter the beneficiary cards while the user types.
searchInput.addEventListener("input", function () {
  const searchText = searchInput.value.toLowerCase().trim();
  let cardsFound = 0;

  beneficiaryCards.forEach(function (card) {
    const cardText = card.dataset.search;
    const matchesSearch = cardText.includes(searchText);

    // Hide cards that do not match the search text.
    card.hidden = !matchesSearch;

    if (matchesSearch) {
      cardsFound++;
    }
  });

  // Show a message when no cards match.
  emptyMessage.hidden = cardsFound > 0;
});

// -------------------- SCROLL ANIMATION --------------------

// Reveal sections when they enter the screen.
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        sectionObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(function (item) {
    sectionObserver.observe(item);
  });
} else {
  // If the browser does not support this feature, show every section.
  revealItems.forEach(function (item) {
    item.classList.add("visible");
  });
}

// Display the current year automatically in the footer.
document.getElementById("year").textContent = new Date().getFullYear();

// -------------------- HANDOVER FORM --------------------

const photoInput = document.getElementById("handoverPhoto");
const photoName = document.getElementById("photoName");

// Display the name of the photo selected by the user.
photoInput.addEventListener("change", function () {
  if (photoInput.files.length > 0) {
    photoName.textContent = "Selected file: " + photoInput.files[0].name;
  } else {
    photoName.textContent = "No photo selected. Use only a photo shared with the beneficiary's consent.";
  }
});

// Show a message when the handover form is submitted.
document.getElementById("handoverForm").addEventListener("submit", function (event) {
  event.preventDefault();
  showMessage("The handover details have been checked on this page. No information or photo has been uploaded.");
  event.target.reset();
  photoName.textContent = "No photo selected. Use only a photo shared with the beneficiary's consent.";
});

// -------------------- ABOUT US AND CONTACT POPUPS --------------------

const modalButtons = document.querySelectorAll("[data-open-modal]");
const modals = document.querySelectorAll(".modal-backdrop");
let lastClickedButton = null;

// Close a popup and return keyboard focus to its open button.
function closeModal(modal) {
  if (modal.hidden) {
    return;
  }

  modal.hidden = true;
  document.body.classList.remove("modal-open");

  if (lastClickedButton) {
    lastClickedButton.focus();
  }
}

// Open the popup selected by the clicked button.
modalButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const modalId = button.dataset.openModal;
    const modal = document.getElementById(modalId);

    lastClickedButton = button;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-close").focus();

    // Close the mobile menu if it is open.
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

// Close each popup with its close button or by clicking outside it.
modals.forEach(function (modal) {
  modal.querySelector(".modal-close").addEventListener("click", function () {
    closeModal(modal);
  });

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeModal(modal);
    }
  });
});

// The Escape key also closes any open popup.
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    modals.forEach(function (modal) {
      closeModal(modal);
    });
  }
});
