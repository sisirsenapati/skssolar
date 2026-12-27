/* SKS Solar subsidy widget v2 — fully isolated */
(function () {
  "use strict";
  if (document.getElementById("sks-subsidy-widget")) return;
  const root = document.createElement("div");
  root.id = "sks-subsidy-widget";
  root.innerHTML = `
    <button class="sksw-launcher" type="button" aria-expanded="false" aria-controls="sksw-panel">
      <span class="sksw-launcher-icon">☀</span><span data-en="Subsidy" data-or="ସବସିଡି" >Subsidy</span>
    </button>
    <section class="sksw-panel" id="sksw-panel" role="dialog" aria-modal="false" aria-label="SKS Solar subsidy details" hidden>
      <header class="sksw-head">
        <span class="sksw-eyebrow">SKS SOLAR SYSTEM · ODISHA</span>
        <button class="sksw-lang" type="button" aria-label="Switch language">ଓଡ଼ିଆ</button>
        <button class="sksw-close" type="button" aria-label="Close">×</button>
        <h2 data-en="Solar Subsidy at a Glance" data-or="ସୋଲାର ସବସିଡି ଏକ ନଜରରେ">Solar Subsidy at a Glance</h2>
        <p data-en="See the Central + Odisha assistance for eligible home rooftop solar." data-or="ଯୋଗ୍ୟ ଘରୋଇ ରୁଫଟପ୍ ସୋଲାର ପାଇଁ କେନ୍ଦ୍ର + ଓଡ଼ିଶା ସହାୟତା ଦେଖନ୍ତୁ।">See the Central + Odisha assistance for eligible home rooftop solar.</p>
      </header>
      <div class="sksw-body">
        <p class="sksw-intro" data-en="Indicative subsidy breakdown shared for residential rooftop solar in Odisha:" data-or="ଓଡ଼ିଶାର ଘରୋଇ ରୁଫଟପ୍ ସୋଲାର ପାଇଁ ଆନୁମାନିକ ସବସିଡି ବିବରଣୀ:">Indicative subsidy breakdown shared for residential rooftop solar in Odisha:</p>
        <div class="sksw-table-wrap">
          <table class="sksw-table">
            <thead><tr><th>System</th><th>Central</th><th>State</th><th>Total</th></tr></thead>
            <tbody>
              <tr data-kw="1"><td>1 kW</td><td>₹30,000</td><td>₹25,000</td><td class="sksw-total">₹55,000</td></tr>
              <tr data-kw="2"><td>2 kW</td><td>₹60,000</td><td>₹50,000</td><td class="sksw-total">₹1,10,000</td></tr>
              <tr data-kw="3" class="sksw-highlight"><td>3 kW+</td><td>₹78,000</td><td>₹60,000</td><td class="sksw-total">₹1,38,000</td></tr>
            </tbody>
          </table>
        </div>
        <div class="sksw-select-title" data-en="Choose your system size" data-or="ଆପଣଙ୍କ ସୋଲାର କ୍ଷମତା ବାଛନ୍ତୁ">Choose your system size</div>
        <div class="sksw-options" role="group" aria-label="Solar system capacity">
          <button class="sksw-option" type="button" data-kw="1" aria-pressed="false"><strong>1 kW</strong><span>₹55,000</span></button>
          <button class="sksw-option" type="button" data-kw="2" aria-pressed="false"><strong>2 kW</strong><span>₹1.10 lakh</span></button>
          <button class="sksw-option" type="button" data-kw="3" aria-pressed="true"><strong>3 kW</strong><span>₹1.38 lakh</span></button>
          <button class="sksw-option" type="button" data-kw="4" aria-pressed="false"><strong>4 kW+</strong><span>₹1.38 lakh*</span></button>
        </div>
        <div class="sksw-result" aria-live="polite">
          <span class="sksw-result-label" data-en="Indicative total subsidy" data-or="ଆନୁମାନିକ ମୋଟ ସବସିଡି">Indicative total subsidy</span>
          <strong id="sksw-total">₹1,38,000</strong>
          <small id="sksw-breakdown">Central ₹78,000 + Odisha ₹60,000</small>
        </div>
        <div class="sksw-form">
          <div class="sksw-field"><label for="sksw-name" data-en="Your name" data-or="ଆପଣଙ୍କ ନାମ">Your name</label><input id="sksw-name" type="text" maxlength="70" autocomplete="name" placeholder="Enter name"></div>
          <div class="sksw-field"><label for="sksw-phone" data-en="Mobile number" data-or="ମୋବାଇଲ୍ ନମ୍ବର">Mobile number</label><input id="sksw-phone" type="tel" inputmode="numeric" maxlength="10" placeholder="10-digit number"></div>
        </div>
        <button class="sksw-cta" type="button" data-en="Get My Free Solar Consultation on WhatsApp ↗" data-or="WhatsApp ରେ ମାଗଣା ପରାମର୍ଶ ନିଅନ୍ତୁ ↗">Get My Free Solar Consultation on WhatsApp ↗</button>
       <nav class="sksw-links"><a href="https://pmsuryaghar.gov.in/" target="_blank" rel="noopener noreferrer">PM Surya Ghar Portal ↗</a><a href="https://mnre.gov.in/" target="_blank" rel="noopener noreferrer">MNRE ↗</a></nav>
      </div>
    </section>`;
  document.body.appendChild(root);

  const panel = root.querySelector(".sksw-panel");
  const launcher = root.querySelector(".sksw-launcher");
  const close = root.querySelector(".sksw-close");
  const totals = {1:{central:30000,state:25000,total:55000},2:{central:60000,state:50000,total:110000},3:{central:78000,state:60000,total:138000},4:{central:78000,state:60000,total:138000}};
  let selected = 3, odia = false;
  const money = n => "₹" + n.toLocaleString("en-IN");
  function skswUpdate(k) {
    selected = Number(k);
    const row = totals[selected];
    root.querySelector("#sksw-total").textContent = money(row.total);
    root.querySelector("#sksw-breakdown").textContent = `Central ${money(row.central)} + Odisha ${money(row.state)}`;
    root.querySelectorAll(".sksw-option").forEach(b => b.setAttribute("aria-pressed", String(Number(b.dataset.kw) === selected)));
  }
  function skswOpen(open) { panel.hidden = !open; launcher.setAttribute("aria-expanded", String(open)); }
  function skswLanguage() {
    odia = !odia;
    root.querySelectorAll("[data-en][data-or]").forEach(el => el.textContent = odia ? el.dataset.or : el.dataset.en);
    root.querySelector(".sksw-lang").textContent = odia ? "English" : "ଓଡ଼ିଆ";
  }
  launcher.addEventListener("click", () => skswOpen(panel.hidden));
  close.addEventListener("click", () => skswOpen(false));
  root.querySelectorAll(".sksw-option").forEach(b => b.addEventListener("click", () => skswUpdate(b.dataset.kw)));
  root.querySelector(".sksw-lang").addEventListener("click", skswLanguage);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) skswOpen(false); });
  root.querySelector(".sksw-cta").addEventListener("click", () => {
    const name = root.querySelector("#sksw-name").value.trim();
    const phone = root.querySelector("#sksw-phone").value.trim();
    if (!name) { root.querySelector("#sksw-name").focus(); alert("Please enter your name."); return; }
    if (!/^[6-9][0-9]{9}$/.test(phone)) { root.querySelector("#sksw-phone").focus(); alert("Please enter a valid 10-digit mobile number."); return; }
    const r = totals[selected];
    const message = `Hello SKS Solar System, I want a free rooftop solar consultation.%0AName: ${encodeURIComponent(name)}%0AMobile: ${encodeURIComponent(phone)}%0ASystem size: ${selected} kW%0AIndicative subsidy: ${encodeURIComponent(money(r.total))} (Central ${encodeURIComponent(money(r.central))} + Odisha ${encodeURIComponent(money(r.state))})%0APlease confirm eligibility and next steps.`;
    window.open("https://wa.me/917077689465?text=Hello%20SKS%20Solar%2C%0A%0AI%20am%20interested%20in%20rooftop%20solar%20installation%20under%20PM%20Surya%20Ghar%20or%20a%20commercial/industrial%20solar%20project.%0A%0AName%3A%0ALocation%3A%0AConsumer%20Category%3A%20Residential%20/%20Commercial%20/%20Industrial%0AMonthly%20Electricity%20Bill%3A%0ARequired%20Solar%20Capacity%3A%0A%0APlease%20guide%20me%20regarding%20eligibility%2C%20applicable%20subsidy%2C%20pricing%20and%20site%20inspection.%0A%0AThank%20you." + message, "_blank", "noopener,noreferrer");
  });
  skswUpdate(3);
})();
