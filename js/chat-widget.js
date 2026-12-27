
/* =========================================
   SKS SOLAR AI ASSISTANT
   Phase 2.1 - Frontend FAQ Prototype
========================================= */

"use strict";

(() => {

  // Prevent duplicate widget initialization
  if (document.getElementById("sks-chat-root")) return;

  const WHATSAPP_NUMBER = "917077689465"; // SKS Solar WhatsApp number
  const AI_AVATAR_PATH = "/assets/images/chatbot.png";

  let currentLanguage = "en";
  let hasWelcomed = false;

  /* =========================================
     LANGUAGE TRANSLATIONS
  ========================================= */

  const translations = {

    en: {
      online: "Your solar support assistant",
      language: "Choose language",

      welcome:
        "Namaste! Welcome to SKS Solar System. ☀️\n\nI can help you understand rooftop solar, PM Surya Ghar, preliminary solar sizing and project enquiries.\n\nHow can I help you today?",

      placeholder: "Type your question...",
      send: "Send",

      questions: [
        "Rooftop solar",
        "PM Surya Ghar",
        "Solar system size",
        "Commercial solar",
        "Book site visit"
      ],

      answers: {

        rooftop:
          "Rooftop solar converts sunlight into electricity using solar panels installed on your roof.\n\nCommon options:\n• On-grid: connected to the electricity grid.\n• Off-grid: uses batteries for backup.\n• Hybrid: combines grid connection and battery storage.\n\nThe right system depends on your consumption, sanctioned load, roof and electricity connection.",

        subsidy:
          "PM Surya Ghar: Muft Bijli Yojana is a Government of India rooftop solar scheme for eligible residential consumers.\n\nGeneral guidance:\n1. Check scheme eligibility and your DISCOM.\n2. Apply through the official national portal.\n3. Select an eligible registered vendor.\n4. Complete installation and DISCOM inspection.\n5. Follow the portal process for subsidy claims.\n\nSubsidy is subject to current scheme rules, eligibility and approval. SKS Solar can guide you through the process.\n\nOfficial portal: https://pmsuryaghar.gov.in/",

        sizing:
          "We can provide a preliminary solar system estimate.\n\nPlease keep these details ready:\n• Average monthly electricity consumption (units)\n• Sanctioned load (kW)\n• Electricity connection type\n• Your location and available roof area\n\nA final system design requires a technical site assessment.",

        commercial:
          "SKS Solar provides solar solutions for commercial and institutional projects.\n\nWe can discuss:\n• Monthly electricity consumption\n• Sanctioned load / contract demand\n• Project location\n• Available rooftop or ground area\n• Project timeline\n• On-grid, hybrid or battery requirements\n\nPlease contact our team for a project discussion.",

        visit:
          "We can help arrange a site visit.\n\nPlease contact our team on WhatsApp and share:\n• Your name\n• Location / PIN code\n• Preferred date\n• Residential or commercial project\n\nOur team can coordinate the next steps."

      },

      fallback:
        "Thank you for your question. I'm currently using the introductory SKS Solar FAQ. For a personalised answer, please contact our team on WhatsApp. Our AI-powered response service will be connected in the next development phase.",

      contact: "Talk to SKS Solar on WhatsApp",

      disclaimer:
        "Preliminary guidance only. Final assessment by SKS Solar."
    },

    or: {

      online: "ଆପଣଙ୍କ ସୋଲାର ସହାୟକ",

      language: "ଭାଷା ବାଛନ୍ତୁ",

      welcome:
        "ନମସ୍କାର! SKS Solar System କୁ ସ୍ୱାଗତ। ☀️\n\nରୁଫଟପ୍ ସୋଲାର, PM Surya Ghar, ସୋଲାର କ୍ଷମତା ଓ ପ୍ରୋଜେକ୍ଟ ବିଷୟରେ ମୁଁ ଆପଣଙ୍କୁ ପ୍ରାରମ୍ଭିକ ସହାୟତା କରିପାରିବି।\n\nଆଜି ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିବି?",

      placeholder: "ଆପଣଙ୍କ ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ...",

      send: "ପଠାନ୍ତୁ",

      questions: [
        "ରୁଫଟପ୍ ସୋଲାର",
        "PM Surya Ghar",
        "ସୋଲାର କ୍ଷମତା",
        "ବାଣିଜ୍ୟିକ ସୋଲାର",
        "ସାଇଟ୍ ଭିଜିଟ୍"
      ],

      answers: {

        rooftop:
          "ରୁଫଟପ୍ ସୋଲାରରେ ଘର କିମ୍ବା କୋଠାର ଛାତ ଉପରେ ସୋଲାର ପ୍ୟାନେଲ୍ ଲଗାଇ ସୂର୍ଯ୍ୟ କିରଣରୁ ବିଦ୍ୟୁତ୍ ଉତ୍ପାଦନ କରାଯାଏ।\n\nମୁଖ୍ୟ ପ୍ରକାର:\n• On-grid: ବିଦ୍ୟୁତ୍ ଗ୍ରିଡ୍ ସହିତ ସଂଯୁକ୍ତ।\n• Off-grid: ବ୍ୟାଟେରୀ ସହିତ କାମ କରେ।\n• Hybrid: ଗ୍ରିଡ୍ ଓ ବ୍ୟାଟେରୀ ଉଭୟ ବ୍ୟବହାର କରେ।\n\nଉପଯୁକ୍ତ ସିଷ୍ଟମ୍ ଆପଣଙ୍କ ବିଦ୍ୟୁତ୍ ବ୍ୟବହାର, ଲୋଡ୍ ଓ ଛାତ ଉପରେ ନିର୍ଭର କରେ।",

        subsidy:
          "PM Surya Ghar: Muft Bijli Yojana ହେଉଛି ଯୋଗ୍ୟ ଘରୋଇ ବିଦ୍ୟୁତ୍ ଉପଭୋକ୍ତାଙ୍କ ପାଇଁ ଭାରତ ସରକାରଙ୍କ ରୁଫଟପ୍ ସୋଲାର ଯୋଜନା।\n\nସାଧାରଣ ପ୍ରକ୍ରିୟା:\n1. ଯୋଗ୍ୟତା ଓ DISCOM ଯାଞ୍ଚ କରନ୍ତୁ।\n2. ସରକାରୀ ପୋର୍ଟାଲରେ ଆବେଦନ କରନ୍ତୁ।\n3. ଯୋଗ୍ୟ ପଞ୍ଜିକୃତ ବିକ୍ରେତା ବାଛନ୍ତୁ।\n4. ସ୍ଥାପନ ଓ DISCOM ଯାଞ୍ଚ ସମ୍ପୂର୍ଣ୍ଣ କରନ୍ତୁ।\n5. ପୋର୍ଟାଲ୍ ଅନୁଯାୟୀ ସବସିଡି ପ୍ରକ୍ରିୟା ପୂରଣ କରନ୍ତୁ।\n\nସବସିଡି ବର୍ତ୍ତମାନର ନିୟମ, ଯୋଗ୍ୟତା ଓ ଅନୁମୋଦନ ଉପରେ ନିର୍ଭର କରେ।\n\nସରକାରୀ ପୋର୍ଟାଲ୍: https://pmsuryaghar.gov.in/",

        sizing:
          "ଆମେ ଆପଣଙ୍କ ପାଇଁ ପ୍ରାରମ୍ଭିକ ସୋଲାର କ୍ଷମତା ଆକଳନ କରିପାରିବୁ।\n\nଦୟାକରି ଏହି ତଥ୍ୟ ପ୍ରସ୍ତୁତ ରଖନ୍ତୁ:\n• ମାସିକ ବିଦ୍ୟୁତ୍ ବ୍ୟବହାର (ୟୁନିଟ୍)\n• ଅନୁମୋଦିତ ଲୋଡ୍ (kW)\n• ବିଦ୍ୟୁତ୍ ସଂଯୋଗ ପ୍ରକାର\n• ଅଞ୍ଚଳ ଓ ଛାତର ଉପଲବ୍ଧ ସ୍ଥାନ\n\nଅନ୍ତିମ ଡିଜାଇନ୍ ପାଇଁ ସାଇଟ୍ ଯାଞ୍ଚ ଆବଶ୍ୟକ।",

        commercial:
          "SKS Solar ବାଣିଜ୍ୟିକ ଓ ଅନୁଷ୍ଠାନିକ ପ୍ରୋଜେକ୍ଟ ପାଇଁ ସୋଲାର ସମାଧାନ ପ୍ରଦାନ କରେ।\n\nଆଲୋଚନା ପାଇଁ:\n• ମାସିକ ବିଦ୍ୟୁତ୍ ବ୍ୟବହାର\n• ଅନୁମୋଦିତ ଲୋଡ୍ / ଡିମାଣ୍ଡ\n• ପ୍ରୋଜେକ୍ଟ ସ୍ଥାନ\n• ଛାତ କିମ୍ବା ଜମିର ଉପଲବ୍ଧ ସ୍ଥାନ\n• ପ୍ରୋଜେକ୍ଟ ସମୟସୀମା\n\nଆମ ଟିମ୍ ସହିତ ଯୋଗାଯୋଗ କରନ୍ତୁ।",

        visit:
          "ଆମେ ସାଇଟ୍ ଭିଜିଟ୍ ପାଇଁ ସମନ୍ୱୟ କରିପାରିବୁ।\n\nଦୟାକରି WhatsApp ରେ ଏହି ତଥ୍ୟ ପଠାନ୍ତୁ:\n• ଆପଣଙ୍କ ନାମ\n• ଅଞ୍ଚଳ / PIN କୋଡ୍\n• ପସନ୍ଦର ତାରିଖ\n• ଘରୋଇ କିମ୍ବା ବାଣିଜ୍ୟିକ ପ୍ରୋଜେକ୍ଟ"

      },

      fallback:
        "ଆପଣଙ୍କ ପ୍ରଶ୍ନ ପାଇଁ ଧନ୍ୟବାଦ। ବର୍ତ୍ତମାନ ମୁଁ SKS Solar ର ପ୍ରାରମ୍ଭିକ FAQ ଆଧାରରେ ସହାୟତା କରୁଛି। ବ୍ୟକ୍ତିଗତ ପରାମର୍ଶ ପାଇଁ WhatsApp ରେ ଆମ ଟିମ୍ ସହିତ ଯୋଗାଯୋଗ କରନ୍ତୁ।",

      contact: "WhatsApp ରେ SKS Solar ସହିତ କଥା ହୁଅନ୍ତୁ",

      disclaimer:
        "ଏହା ପ୍ରାରମ୍ଭିକ ସୂଚନା। ଅନ୍ତିମ ଯାଞ୍ଚ SKS Solar କରିବ।"

    }

  };

  /* =========================================
     CREATE CHAT WIDGET HTML
  ========================================= */

  const root = document.createElement("div");
  root.id = "sks-chat-root";

  root.innerHTML = `

    <section
      class="sks-chat-window"
      id="sks-chat-window"
      role="dialog"
      aria-label="SKS Solar Assistant"
      aria-modal="false"
      aria-hidden="true"
    >

      <header class="sks-chat-header">

        <div class="sks-chat-avatar">
          <img
            src="${AI_AVATAR_PATH}"
            alt="SKS Solar AI Assistant"
          >
        </div>

        <div class="sks-chat-heading">
          <strong>SKS Solar Assistant</strong>
          <span id="sks-chat-online"></span>
        </div>

        <button
          class="sks-chat-close"
          id="sks-chat-close"
          type="button"
          aria-label="Close chat"
        >×</button>

      </header>

      <div class="sks-chat-toolbar">

        <span id="sks-chat-language-label"></span>

        <div class="sks-language-switch">

          <button
            type="button"
            data-language="en"
            class="active"
          >EN</button>

          <button
            type="button"
            data-language="or"
          >ଓଡ଼ିଆ</button>

        </div>

      </div>

      <div
        class="sks-chat-messages"
        id="sks-chat-messages"
        aria-live="polite"
        aria-relevant="additions"
      ></div>

      <div
        class="sks-chat-quick"
        id="sks-chat-quick"
      ></div>

      <form
        class="sks-chat-input-area"
        id="sks-chat-form"
      >

        <input
          class="sks-chat-input"
          id="sks-chat-input"
          type="text"
          maxlength="500"
          autocomplete="off"
          placeholder="Type your question..."
          aria-label="Type your question"
        >

        <button
          class="sks-chat-send"
          type="submit"
          aria-label="Send message"
        >➤</button>

      </form>

      <footer class="sks-chat-footer">

        <span id="sks-chat-disclaimer"></span>

        <br>

        <a
          id="sks-chat-whatsapp"
          target="_blank"
          rel="noopener noreferrer"
        ></a>

      </footer>

    </section>

    <button
      class="sks-chat-launcher"
      id="sks-chat-launcher"
      type="button"
      aria-label="Open SKS Solar chat"
      aria-expanded="false"
      aria-controls="sks-chat-window"
    >

      <img
        class="sks-chat-launcher-image"
        src="${AI_AVATAR_PATH}"
        alt=""
        aria-hidden="true"
      >

      <span class="sks-chat-notification"></span>

    </button>

  `;

  document.body.appendChild(root);

  /* =========================================
     ELEMENT REFERENCES
  ========================================= */

  const windowEl = document.getElementById("sks-chat-window");

  const launcher = document.getElementById("sks-chat-launcher");

  const closeButton = document.getElementById("sks-chat-close");

  const messages = document.getElementById("sks-chat-messages");

  const quick = document.getElementById("sks-chat-quick");

  const form = document.getElementById("sks-chat-form");

  const input = document.getElementById("sks-chat-input");

  const whatsappLink = document.getElementById("sks-chat-whatsapp");


  /* =========================================
     HELPER FUNCTIONS
  ========================================= */

  function getText() {
    return translations[currentLanguage];
  }


  function addMessage(text, sender = "bot") {

    const message = document.createElement("div");

    message.className = `sks-chat-message ${sender}`;

    message.textContent = text;

    messages.appendChild(message);

    messages.scrollTop = messages.scrollHeight;

  }


  /* =========================================
     WHATSAPP INTEGRATION
  ========================================= */

  function openWhatsApp() {

    const text = currentLanguage === "or"

      ? "ନମସ୍କାର SKS Solar, ମୁଁ ସୋଲାର ବିଷୟରେ ଅଧିକ ଜାଣିବାକୁ ଚାହୁଁଛି।"

      : "Hello SKS Solar, I would like to know more about your solar solutions.";

    const url =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank", "noopener,noreferrer");

  }


  /* =========================================
     QUESTION CLASSIFICATION
  ========================================= */

  function getAnswer(question) {

    const q = question.toLowerCase();

    if (
      /surya ghar|subsidy|ସବସିଡି|ସୂର୍ଯ୍ୟ ଘର|ଯୋଜନା/.test(q)
    ) {
      return "subsidy";
    }

    if (
      /commercial|industrial|factory|business|ବାଣିଜ୍ୟିକ|କାରଖାନା/.test(q)
    ) {
      return "commercial";
    }

    if (
      /size|capacity|kw|unit|consumption|କ୍ଷମତା|ୟୁନିଟ୍|ଲୋଡ୍/.test(q)
    ) {
      return "sizing";
    }

    if (
      /visit|appointment|inspection|ସାଇଟ୍|ଭିଜିଟ୍|ପରିଦର୍ଶନ/.test(q)
    ) {
      return "visit";
    }

    if (
      /solar|rooftop|panel|inverter|ସୋଲାର|ଛାତ|ପ୍ୟାନେଲ୍/.test(q)
    ) {
      return "rooftop";
    }

    return null;

  }


  /* =========================================
     HANDLE CUSTOMER QUESTIONS
  ========================================= */

  function handleQuestion(question) {

    const cleanQuestion = question.trim();

    if (!cleanQuestion) return;

    addMessage(cleanQuestion, "user");

    const answerKey = getAnswer(cleanQuestion);

    const text = getText();

    if (answerKey) {

      addMessage(text.answers[answerKey], "bot");

    } else {

      addMessage(text.fallback, "bot");

    }

  }


  /* =========================================
     QUICK QUESTION BUTTONS
  ========================================= */

  function renderQuickQuestions() {

    const text = getText();

    quick.replaceChildren();

    const keys = [
      "rooftop",
      "subsidy",
      "sizing",
      "commercial",
      "visit"
    ];

    text.questions.forEach((question, index) => {

      const button = document.createElement("button");

      button.type = "button";

      button.textContent = question;

      button.addEventListener("click", () => {

        const key = keys[index];

        addMessage(question, "user");

        addMessage(text.answers[key], "bot");

      });

      quick.appendChild(button);

    });

  }


  /* =========================================
     LANGUAGE SWITCHING
  ========================================= */

  function setLanguage(language) {

    currentLanguage = language;

    const text = getText();

    document.getElementById("sks-chat-online").textContent =
      text.online;

    document.getElementById("sks-chat-language-label").textContent =
      text.language;

    document.getElementById("sks-chat-disclaimer").textContent =
      text.disclaimer;

    input.placeholder = text.placeholder;

    whatsappLink.textContent = text.contact;

    document.querySelectorAll("[data-language]").forEach((button) => {

      button.classList.toggle(
        "active",
        button.dataset.language === currentLanguage
      );

    });

    renderQuickQuestions();

    if (!hasWelcomed) {

      messages.replaceChildren();

      addMessage(text.welcome);

      hasWelcomed = true;

    }

  }


  /* =========================================
     OPEN AND CLOSE CHAT
  ========================================= */

  function openChat() {

    windowEl.classList.add("is-open");

    windowEl.setAttribute("aria-hidden", "false");

    launcher.setAttribute("aria-expanded", "true");

    if (!hasWelcomed) {

      setLanguage(currentLanguage);

    }

    input.focus();

  }


  function closeChat() {

    windowEl.classList.remove("is-open");

    windowEl.setAttribute("aria-hidden", "true");

    launcher.setAttribute("aria-expanded", "false");

    launcher.focus();

  }


  /* =========================================
     EVENT LISTENERS
  ========================================= */

  launcher.addEventListener("click", () => {

    if (windowEl.classList.contains("is-open")) {

      closeChat();

    } else {

      openChat();

    }

  });


  closeButton.addEventListener("click", closeChat);


  document.querySelectorAll("[data-language]").forEach((button) => {

    button.addEventListener("click", () => {

      setLanguage(button.dataset.language);

    });

  });


  form.addEventListener("submit", (event) => {

    event.preventDefault();

    const question = input.value;

    input.value = "";

    handleQuestion(question);

  });


  /* =========================================
     WHATSAPP FOOTER LINK
  ========================================= */

  whatsappLink.href =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello SKS Solar, I need assistance.")}`;

  whatsappLink.addEventListener("click", (event) => {

    event.preventDefault();

    openWhatsApp();

  });


  /* =========================================
     ESCAPE KEY TO CLOSE CHAT
  ========================================= */

  document.addEventListener("keydown", (event) => {

    if (
      event.key === "Escape" &&
      windowEl.classList.contains("is-open")
    ) {

      closeChat();

    }

  });


  /* =========================================
     INITIALIZE WIDGET
  ========================================= */

  setLanguage("en");

})();
