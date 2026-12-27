
"use strict";

/* =========================================
   SKS SOLAR SYSTEM - APP.JS
   ========================================= */

// 1. AUTOMATIC FOOTER YEAR
const yearElement = document.getElementById("currentYear");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// 2. MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  // Close mobile menu after clicking a navigation link
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });

  // Close menu when clicking outside it
  document.addEventListener("click", (event) => {
    const clickedInsideMenu = mainNav.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    }
  });
}


// 3. SOLAR SYSTEM SIZE ESTIMATOR

/* =========================================
   TPCODL DOMESTIC BILL & SOLAR SAVINGS
   FY 2026-27
   ========================================= */

const calculateButton = document.getElementById("calculateBtn");

if (calculateButton) {
  const money = (value) =>
    "₹ " + Math.round(value).toLocaleString("en-IN");

  // Telescopic domestic energy charge calculation
  function domesticEnergyCharge(units) {
    let remaining = Math.max(0, units);
    let charge = 0;

    const slabs = [
      { limit: 50, rate: 2.90 },
      { limit: 150, rate: 4.70 },
      { limit: 200, rate: 5.70 },
      { limit: Infinity, rate: 6.10 }
    ];

    for (const slab of slabs) {
      const slabUnits = Math.min(remaining, slab.limit);
      charge += slabUnits * slab.rate;
      remaining -= slabUnits;

      if (remaining <= 0) break;
    }

    return charge;
  }

  function calculateTPCODLSolar() {
    const monthlyUnits = Number(
      document.getElementById("monthlyUnits").value
    );

    const sanctionedLoad = Number(
      document.getElementById("sanctionedLoad").value
    );

    const solarCapacity = Number(
      document.getElementById("solarCapacity").value
    );

    const solarYield = Number(
      document.getElementById("solarYield").value
    );

    if (
      !Number.isFinite(monthlyUnits) ||
      !Number.isFinite(sanctionedLoad) ||
      !Number.isFinite(solarCapacity) ||
      !Number.isFinite(solarYield) ||
      monthlyUnits <= 0 ||
      sanctionedLoad <= 0 ||
      solarCapacity < 1 ||
      solarYield <= 0 ||
      monthlyUnits > 100000 ||
      sanctionedLoad > 500 ||
      solarCapacity > 500 ||
      solarYield > 200
    ) {
      alert("Please enter valid electricity and solar system details.");
      return;
    }

    // DRES capacity cannot exceed the applicable sanctioned load
    if (solarCapacity > sanctionedLoad) {
      alert(
        "The proposed solar capacity exceeds the sanctioned load. " +
        "Please check the applicable TPCODL connectivity and approval requirements."
      );
      return;
    }

    // FY 2026-27 TPCODL domestic MMFC
    const fixedCharge = Math.ceil(sanctionedLoad) * 20;

    // Estimated solar energy generated in one month
    const generation = solarCapacity * solarYield;

    // Simple monthly net-metering energy offset scenario
    const gridUnits = Math.max(0, monthlyUnits - generation);

    // Energy charges before and after solar
    const energyBefore = domesticEnergyCharge(monthlyUnits);
    const energyAfter = domesticEnergyCharge(gridUnits);

    // Fixed charge remains payable after solar
    const billBefore = energyBefore + fixedCharge;
    const billAfter = energyAfter + fixedCharge;

    const saving = Math.max(0, billBefore - billAfter);

    document.getElementById("monthlySaving").textContent =
      money(saving);

    document.getElementById("billBefore").textContent =
      money(billBefore);

    document.getElementById("billAfter").textContent =
      money(billAfter);

    document.getElementById("solarGeneration").textContent =
      Math.round(generation).toLocaleString("en-IN") + " units";

    document.getElementById("gridUnits").textContent =
      Math.round(gridUnits).toLocaleString("en-IN") + " units";

    document.getElementById("fixedCharge").textContent =
      money(fixedCharge);
  }

  calculateButton.addEventListener("click", calculateTPCODLSolar);

  calculateTPCODLSolar();
}

/* =========================================
   SAMPLE ELECTRICITY BILL HELP MODAL
   ========================================= */

const billHelpBtn = document.getElementById("billHelpBtn");
const billHelpModal = document.getElementById("billHelpModal");
const closeBillModal = document.getElementById("closeBillModal");
const billModalBackdrop = document.getElementById("billModalBackdrop");
const billGuideDone = document.getElementById("billGuideDone");

function openBillHelp() {
  if (!billHelpModal) return;

  billHelpModal.classList.add("open");
  billHelpModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  closeBillModal?.focus();
}

function hideBillHelp() {
  if (!billHelpModal) return;

  billHelpModal.classList.remove("open");
  billHelpModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  billHelpBtn?.focus();
}

billHelpBtn?.addEventListener("click", openBillHelp);
closeBillModal?.addEventListener("click", hideBillHelp);
billModalBackdrop?.addEventListener("click", hideBillHelp);
billGuideDone?.addEventListener("click", () => {
  hideBillHelp();
  document.getElementById("monthlyUnits")?.focus();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && billHelpModal?.classList.contains("open")) {
    hideBillHelp();
  }
});




// 4. WHATSAPP ENQUIRY FORM
// const contactForm = document.getElementById("contactForm");

// if (contactForm) {
//   contactForm.addEventListener("submit", (event) => {
//     event.preventDefault();

//     if (!contactForm.reportValidity()) {
//       return;
//     }

//     const name = document.getElementById("customerName").value.trim();
//     const phone = document.getElementById("customerPhone").value.trim();
//     const email = document.getElementById("customerEmail").value.trim();
//     const service = document.getElementById("serviceType").value;
//     const message = document.getElementById("customerMessage").value.trim();

//     // Basic phone validation
//     if (!/^[6-9]\d{9}$/.test(phone)) {
//       alert("Please enter a valid 10-digit Indian mobile number.");
//       return;
//     }

//     const whatsappNumber = "919861116342";

//     const whatsappMessage = [
//       "Hello SKS Solar System,",
//       "",
//       "I would like to enquire about your services.",
//       "",
//       `Name: ${name}`,
//       `Phone: ${phone}`,
//       `Email: ${email || "Not provided"}`,
//       `Service: ${service}`,
//       `Requirement: ${message || "Not provided"}`,
//       "",
//       "Please contact me to discuss further.",
//       "",
//       "Thank you."
//     ].join("\n");

//     const whatsappURL =
//       `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

//     window.open(whatsappURL, "_blank", "noopener,noreferrer");
//   });
// }
// 4. WHATSAPP ENQUIRY FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        const name = document.getElementById("customerName").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();
        const email = document.getElementById("customerEmail").value.trim();

        const customerType = document.getElementById("customerType").value;
        const location = document.getElementById("customerLocation").value.trim();
        const monthlyBill = document.getElementById("monthlyBill").value;
        const roofType = document.getElementById("roofType").value;

        const service = document.getElementById("serviceType").value;
        const message = document.getElementById("customerMessage").value.trim();

        // Validate Indian mobile number
        if (!/^[6-9]\d{9}$/.test(phone)) {
            alert("Please enter a valid 10-digit Indian mobile number.");
            return;
        }

        // SKS Solar WhatsApp number
        const whatsappNumber = "917077689465"; // Replace with your actual WhatsApp number

        // Prepare customer enquiry
        const whatsappMessage = [

            "🌞 NEW SOLAR ENQUIRY - SKS SOLAR",

            "------------------------------",

            `Customer Type: ${customerType}`,

            `Name: ${name}`,

            `Mobile: ${phone}`,

            `Email: ${email || "Not provided"}`,

            `Location: ${location}`,

            `Monthly Electricity Bill: ${monthlyBill}`,

            `Roof Type: ${roofType || "Not specified"}`,

            `Interested Service: ${service}`,

            `Additional Requirements: ${message || "Not provided"}`,

            "------------------------------",

            "Source: SKS Solar Website",

            "Please contact me regarding this enquiry."

        ].join("\n");

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");

    });

}

/* =========================================
   PWA SERVICE WORKER REGISTRATION
   ========================================= */

if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register("/sw.js");

      console.log(
        "SKS Solar PWA registered:",
        registration.scope
      );

    } catch (error) {
      console.error(
        "PWA registration failed:",
        error
      );
    }
  });
}
