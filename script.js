/* ==========================================================================
   Gridloom — Billing Toggle Script
   Reads prices strictly from data-monthly and data-yearly attributes in HTML.
   No price numbers are hardcoded inside this file.
   ========================================================================== */

// Formatter for Indian Rupee currency display using en-IN grouping
const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

// Query interactive controls and dynamic elements once on startup
const toggleButtons = document.querySelectorAll(".toggle-btn");
const priceElements = document.querySelectorAll(".price-value");
const unitElements = document.querySelectorAll(".price-unit");
const savingsNote = document.getElementById("savings-note");
const cardSavingsNotes = document.querySelectorAll(".card-savings");
const liveAnnouncement = document.getElementById("billing-announcement");
const ctaButtons = document.querySelectorAll(".cta-btn");
const planFeedback = document.getElementById("plan-feedback");

const pricingGrid = document.querySelector(".pricing-grid");
const starterCard = document.querySelector(".card-starter");
const proCard = document.querySelector(".card-pro");
const teamCard = document.querySelector(".card-team");
const mobileQuery = window.matchMedia("(max-width: 799px)");

// Track current billing mode ("monthly" is the default)
let currentBilling = "monthly";

/**
 * Keep DOM order matching visual order without using CSS "order":
 *   - Below 800px (mobile/tablet): Pro -> Starter -> Team
 *   - 800px and wider (desktop)  : Starter -> Pro -> Team
 * Also restores focus if a button inside the grid was focused during resize.
 */
function syncCardOrder(event) {
  if (!pricingGrid || !starterCard || !proCard || !teamCard) {
    return;
  }

  const desiredOrder = event.matches
    ? [proCard, starterCard, teamCard]
    : [starterCard, proCard, teamCard];

  // Skip DOM writes if cards are already in the right order
  const isAlreadyOrdered = desiredOrder.every(
    (card, index) => pricingGrid.children[index] === card
  );
  if (isAlreadyOrdered) {
    return;
  }

  const focusedBefore = document.activeElement;
  const shouldRestoreFocus = pricingGrid.contains(focusedBefore);

  // append() moves existing nodes in place (no cloning, keeps all event listeners)
  pricingGrid.append(...desiredOrder);

  if (shouldRestoreFocus) {
    focusedBefore.focus();
  }
}

/**
 * Format a numeric attribute value as Indian Rupees (₹).
 */
function formatPrice(rawValue) {
  const amount = Number(rawValue);
  if (!Number.isFinite(amount)) {
    return "";
  }
  return inrFormatter.format(amount);
}

/**
 * Update toggle button states, visible prices, billing units,
 * savings notes, and (optionally) announce the change to screen readers.
 */
function updateBilling(billingMode, shouldAnnounce) {
  currentBilling = billingMode;
  const isYearly = billingMode === "yearly";
  const unitText = isYearly ? "per year" : "per month";
  const datasetKey = isYearly ? "yearly" : "monthly";

  // 1. Update toggle button visual state and aria-pressed attribute
  for (const btn of toggleButtons) {
    const isActive = btn.dataset.billing === billingMode;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  }

  // 2. Read prices from data-monthly / data-yearly and display formatted values
  const summaryParts = [];
  priceElements.forEach((priceEl, index) => {
    const formatted = formatPrice(priceEl.dataset[datasetKey]);
    priceEl.textContent = formatted;

    if (unitElements[index]) {
      unitElements[index].textContent = unitText;
    }

    // Build readable phrase for the screen-reader announcement
    const card = priceEl.closest(".card");
    const planTitle = card ? card.querySelector(".plan-name") : null;
    if (planTitle) {
      summaryParts.push(planTitle.textContent.trim() + " " + formatted + " " + unitText);
    }
  });

  // 3. Show the "Save about 20%" note only in yearly view
  savingsNote.hidden = !isYearly;
  for (const note of cardSavingsNotes) {
    note.hidden = !isYearly;
  }

  // 4. Clear any stale CTA message when billing period changes
  planFeedback.hidden = true;
  planFeedback.textContent = "";

  // 5. Announce updated prices politely on user toggle (skip on initial load)
  if (shouldAnnounce) {
    const savingsText = isYearly ? " Save about 20%." : "";
    liveAnnouncement.textContent =
      "Switched to " + billingMode + " billing. " + summaryParts.join(", ") + "." + savingsText;
  }
}

// Attach click listener to Monthly and Yearly buttons
for (const btn of toggleButtons) {
  btn.addEventListener("click", () => {
    const selectedMode = btn.dataset.billing;
    if (selectedMode === currentBilling) {
      return;
    }
    updateBilling(selectedMode, true);
  });
}

// Provide clear demo feedback when a plan button is activated
for (const btn of ctaButtons) {
  btn.addEventListener("click", () => {
    const planName = btn.dataset.plan;
    const card = btn.closest(".card");
    const priceEl = card ? card.querySelector(".price-value") : null;
    const unitEl = card ? card.querySelector(".price-unit") : null;
    const priceText = priceEl ? priceEl.textContent : "";
    const unitText = unitEl ? unitEl.textContent : "";

    planFeedback.textContent =
      "Demo selection: Gridloom " + planName + " (" + priceText + " " + unitText + "). No payment was processed.";
    planFeedback.hidden = false;
  });
}

// Initialize card order for the current viewport and listen for resizes
syncCardOrder(mobileQuery);
if (typeof mobileQuery.addEventListener === "function") {
  mobileQuery.addEventListener("change", syncCardOrder);
} else if (typeof mobileQuery.addListener === "function") {
  mobileQuery.addListener(syncCardOrder);
}

// Initialize the view using Monthly as the default billing mode
updateBilling("monthly", false);
