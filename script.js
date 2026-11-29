// WriteMate front-end demo. Replace the WhatsApp number below before publishing.
const WHATSAPP_NUMBER = "919801265656"; // Example format: 919876543210 (digits only)

const serviceSelect = document.getElementById("service");
// const pricingType = document.getElementById("pricingType");
const pagesInput = document.getElementById("pages");
const pagesWrap = document.getElementById("pagesWrap");
const totalPrice = document.getElementById("totalPrice");
const priceExplanation = document.getElementById("priceExplanation");
const paymentSummary = document.getElementById("paymentSummary");
const orderForm = document.getElementById("orderForm");
const formMessage = document.getElementById("formMessage");

const pricingOptions = {
  assignment: [
    ["custom", "Custom · per page"],
    ["assignmentPackage", "Assignment package · ₹400–₹500"]
  ],
  notes: [
    ["custom", "Custom · per page"],
    ["unit", "Complete unit · ₹250"]
  ],
  qa: [
    ["custom", "Custom · per page"],
    ["qaPackage", "Q&A package · from ₹150"]
  ]
};

function selectedMode() {
  return document.querySelector('input[name="mode"]:checked').value;
}

function updatePricingOptions() {
  const service = serviceSelect.value;
  const current = pricingType.value;
  pricingType.innerHTML = "";
  pricingOptions[service].forEach(([value, label]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    pricingType.appendChild(option);
  });
  pricingType.value = pricingOptions[service].some(item => item[0] === current)
    ? current : "custom";
  updateEstimate();
}

function calculateEstimate() {
  const type = service.value;
  const pages = Math.max(5, Math.min(500, Number(pagesInput.value) || 5));

  if (type === "custom") {
    return {
      amount: pages * 7,
      note: `${pages} pages × ₹7. Minimum 5 pages required.`
    };
  }

  if (type === "notes") {
    return {
      amount: 149,
      note: "Complete one unit notes."
    };
  }

  if (type === "assignment") {
    return {
      amount: 249,
      note: "One complete assignment."
    };
  }

  if (type === "qa") {
    return {
      amount: 19,
      note: "Limited time offer."
    };
  }
}

function updateEstimate() {
  const isCustom = service.value === "custom";

  pagesWrap.hidden = !isCustom;
  pagesInput.required = isCustom;
  pagesInput.disabled = !isCustom;

  const pages = Number(pagesInput.value);
  const mode = selectedMode();

  if (isCustom && (!pagesInput.value || pages < 5)) {
    totalPrice.textContent = "₹0";
    priceExplanation.textContent = "Please enter at least 5 pages.";
    paymentSummary.textContent = "Minimum 5 pages required.";
    return;
  }

  if (isCustom && pages > 50) {
    totalPrice.textContent = "₹0";
    priceExplanation.textContent = "Maximum 50 pages allowed.";
    paymentSummary.textContent = "Please enter up to 50 pages.";
    return;
  }

  const estimate = calculateEstimate();

  totalPrice.textContent = `₹${estimate.amount}`;
  priceExplanation.textContent = estimate.note;

  paymentSummary.textContent = mode.startsWith("Online")
    ? `Online: 100% advance after quote confirmation · ₹${estimate.amount}`
    : `Offline: 50% advance ₹${estimate.amount / 2} · 50% at handover ₹${estimate.amount / 2}`;
}

// serviceSelect.addEventListener("change", updatePricingOptions);
// pricingType.addEventListener("change", updateEstimate);
// pagesInput.addEventListener("input", updateEstimate);
// document.querySelectorAll('input[name="mode"]').forEach(input => input.addEventListener("change", updateEstimate));

serviceSelect.addEventListener("change", updateEstimate);

pagesInput.addEventListener("input", updateEstimate);

document.querySelectorAll('input[name="mode"]').forEach(input => {
  input.addEventListener("change", updateEstimate);
});

document.querySelectorAll("[data-service-link]").forEach(link => {
  link.addEventListener("click", () => {
    serviceSelect.value = link.dataset.serviceLink;
    updateEstimate();
  });
});

orderForm.addEventListener("submit", event => {
  event.preventDefault();

  const serviceNames = {
    assignment: "Assignment Writing",
    notes: "Notes Writing",
    custom: "Custom Notes Writing",
    qa: "Lab File Writing"
  };

  const estimate = calculateEstimate();
  const mode = selectedMode();

  const subject = document.getElementById("subject").value.trim() || "Not specified";
  const deadline = document.getElementById("deadline").value || "Not specified";
  const details = document.getElementById("details").value.trim() || "None";

  const pages = serviceSelect.value === "custom"
    ? `${pagesInput.value} pages`
    : "Not applicable";

  const payment = mode.startsWith("Online")
    ? "100% advance after final quote confirmation"
    : "50% advance + 50% at physical handover";

  const message = [
    "Heyyy!! I'd like to place an order.",
    "",
    `Service: ${serviceNames[serviceSelect.value]}`,
    `Format: ${mode}`,
    `Quantity: ${pages}`,
    `Subject/topic: ${subject}`,
    `Deadline: ${deadline}`,
    `Estimated price: ₹${estimate.amount}`,
    `Payment terms: ${payment}`,
    `Additional details: ${details}`,
    "",
    "Please confirm my order and payment details."
  ].join("\n");

  if (!/^91\d{10}$/.test(WHATSAPP_NUMBER)) {
    formMessage.textContent = "Demo mode: add your 10-digit WhatsApp number in script.js to activate the contact link.";

    const preview = document.createElement("button");
    preview.type = "button";
    preview.className = "btn btn-quiet btn-full";
    preview.style.marginTop = "10px";
    preview.textContent = "Copy order message";

    preview.onclick = async () => {
      try {
        await navigator.clipboard.writeText(message);
        preview.textContent = "Order message copied ✓";
      } catch {
        formMessage.textContent = "Copy is unavailable in this browser.";
      }
    };

    const old = document.getElementById("copyOrder");
    if (old) old.remove();

    preview.id = "copyOrder";
    formMessage.after(preview);
    return;
  }

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");

  formMessage.textContent = "Your order summary is ready in WhatsApp. Confirm the final quote before paying.";
});

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

document.getElementById("year").textContent = new Date().getFullYear();
updateEstimate();

