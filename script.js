const DATA_FILE = "mock-input.json";
const TIME_PATTERN = /^\d{2}:\d{2}$/;

const gridEl = document.getElementById("services-grid");
const statusEl = document.getElementById("status-message");
const errorBannerEl = document.getElementById("error-banner");
const emptyStateEl = document.getElementById("empty-state");
const slotFilterEl = document.getElementById("slot-filter");
const searchInputEl = document.getElementById("search-input");

let allServices = [];

function validateRecord(record) {
  const issues = [];

  if (!record || typeof record !== "object") {
    return ["Invalid record format"];
  }
  if (!record.service_id || String(record.service_id).trim() === "") {
    issues.push("Missing service_id");
  }
  if (!record.name || String(record.name).trim() === "") {
    issues.push("Missing name");
  }
  if (typeof record.duration_min !== "number" || record.duration_min <= 0) {
    issues.push("Invalid duration_min (must be > 0)");
  }
  if (typeof record.price !== "number" || record.price < 0) {
    issues.push("Invalid price (must be >= 0)");
  }
  if (!record.available_slot || !TIME_PATTERN.test(String(record.available_slot))) {
    issues.push("Invalid available_slot (expected HH:MM)");
  }

  return issues;
}

function renderServices() {
  const selectedSlot = slotFilterEl.value;
  const query = searchInputEl.value.trim().toLowerCase();

  const filtered = allServices.filter((item) => {
    const matchesSlot = selectedSlot === "all" || item.available_slot === selectedSlot;
    const idText = String(item.service_id || "").toLowerCase();
    const nameText = String(item.name || "").toLowerCase();
    const matchesQuery = !query || idText.includes(query) || nameText.includes(query);
    return matchesSlot && matchesQuery;
  });

  gridEl.innerHTML = "";
  emptyStateEl.hidden = filtered.length > 0;
  statusEl.textContent = `Showing ${filtered.length} of ${allServices.length} services.`;

  filtered.forEach((service) => {
    const issues = validateRecord(service);
    const isInvalid = issues.length > 0;

    const card = document.createElement("article");
    card.className = isInvalid ? "service-card is-invalid" : "service-card";

    card.innerHTML = `
      <span class="service-id">${service.service_id ?? "MISSING ID"}</span>
      <h2 class="service-title">${service.name ?? "Unnamed Service"}</h2>
      <ul class="service-details">
        <li><strong>Duration:</strong> ${service.duration_min ?? "Missing"} min</li>
        <li><strong>Price:</strong> ${service.price ?? "Missing"} (fictional units)</li>
        <li><strong>Available slot:</strong> ${service.available_slot ?? "Missing"}</li>
      </ul>
      ${isInvalid ? `<p class="service-warning">Validation issue: ${issues.join("; ")}</p>` : ""}
      <button type="button" class="book-btn" ${isInvalid ? "disabled" : ""}>
        ${isInvalid ? "Unavailable (Invalid Data)" : "Select Service"}
      </button>
    `;

    const btn = card.querySelector(".book-btn");
    if (!isInvalid) {
      btn.addEventListener("click", () => {
        statusEl.textContent = `Selected ${service.service_id} (${service.name}) at ${service.available_slot}.`;
      });
    }

    gridEl.appendChild(card);
  });
}

async function loadData() {
  try {
    const response = await fetch(DATA_FILE);
    if (!response.ok) {
      throw new Error(`Could not load ${DATA_FILE} (HTTP ${response.status}).`);
    }

    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) {
      allServices = [];
      errorBannerEl.hidden = false;
      errorBannerEl.textContent = "Input file is empty or not a valid list of services.";
      renderServices();
      return;
    }

    allServices = data;
    errorBannerEl.hidden = true;
    renderServices();
  } catch (err) {
    allServices = [];
    errorBannerEl.hidden = false;
    errorBannerEl.textContent = err.message;
    emptyStateEl.hidden = true;
    statusEl.textContent = "0 services loaded.";
  }
}

slotFilterEl.addEventListener("change", renderServices);
searchInputEl.addEventListener("input", renderServices);

loadData();
