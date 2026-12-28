(() => {
  const I18N = {
    en: {
      brandSub: "Doctrine · Story · Place Pathways",
      navPortal: "Portal",
      navVerify: "Verify Quote",
      navDaily: "Daily Study",
      navDev: "Developers",
      themeDay: "Parchment",
      themeNight: "Celestial",
      eyebrow: "Cross-App Theravāda Curriculum · Print-Ready",
      heroTitle: "Doctrine, Story & Geography Together",
      heroLead:
        "Six curated Theravāda study pathways uniting canonical Tipiṭaka concepts, verified Jātaka stories, classical South & Southeast Asian historical sites, and direct sutta references on one page.",
      scopeBanner:
        "Editorial study curation: every link points to an independently verified record while keeping early canonical text, Jātaka commentary tales, and archaeological geography strictly separated.",
      printBtn: "Print Study Handout",
      footerNote: "DhammaAtlas Open Digital Humanities · Print this page for Dhamma-school or seminar handouts.",
      colConcepts: "1. Tipiṭaka Concepts",
      colJatakas: "2. Verified Jātakas",
      colPlaces: "3. Historical Sites",
      primarySutta: "Primary Sutta:",
      openCouncilOverlay: "View on Councils Overlay ↗",
    },
    si: {
      brandSub: "ධර්මය · ජාතක කතා · ඓතිහාසික ස්ථාන",
      navPortal: "ද්වාරය",
      navVerify: "පාඨ පරීක්ෂාව",
      navDaily: "දෛනික අධ්‍යයනය",
      navDev: "සංවර්ධකයින්",
      themeDay: "පුස්කොළ තේමාව",
      themeNight: "අඳුරු තේමාව",
      eyebrow: "ත්‍රිවිධ ථේරවාද අධ්‍යයන මාර්ග · මුද්‍රණයට සුදුසුයි",
      heroTitle: "ධර්මය, ජාතක කතා සහ භූගෝලීය පසුබිම එකට",
      heroLead:
        "ත්‍රිපිටක සංකල්ප, සත්‍යාපිත ජාතක කතා, දකුණු හා අග්නිදිග ආසියානු බෞද්ධ ඓතිහාසික ස්ථාන සහ සෘජු සූත්‍ර යොමු එකම පිටුවකින් සම්බන්ධ කරන අධ්‍යයන මාර්ග හයකි.",
      scopeBanner:
        "සංස්කාරක අධ්‍යයන සංග්‍රහයකි: සෑම සබැඳියක්ම ස්වාධීනව සත්‍යාපිත වාර්තාවකට යොමු වන අතර මුල් පිටකය, ජාතක අටුවාව සහ පුරාවිද්‍යාත්මක සාක්ෂි වෙන් වෙන්ව තබා ඇත.",
      printBtn: "අධ්‍යයන පත්‍රිකාව මුද්‍රණය කරන්න",
      footerNote: "DhammaAtlas විවෘත ඩිජිටල් මානව ශාස්ත්‍ර · දහම් පාසල් සහ පර්යේෂණ අත්පත්‍රිකා සඳහා මුද්‍රණය කළ හැක.",
      colConcepts: "1. ත්‍රිපිටක සංකල්ප",
      colJatakas: "2. සත්‍යාපිත ජාතක කතා",
      colPlaces: "3. ඓතිහාසික ස්ථාන",
      primarySutta: "මූලික සූත්‍ර යොමුව:",
      openCouncilOverlay: "සංගායනා සිතියම බලන්න ↗",
    },
  };

  const root = document.documentElement;
  const listEl = document.getElementById("pathways-list");
  const themeBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const printBtn = document.getElementById("print-btn");
  const langButtons = [document.getElementById("lang-en"), document.getElementById("lang-si")];

  const params = new URLSearchParams(window.location.search);
  let savedLang = null;
  let savedTheme = null;
  try {
    savedLang = localStorage.getItem("dhammaatlas_lang");
    savedTheme = localStorage.getItem("dhammaatlas_theme");
  } catch (_) {}

  let currentLang = params.get("lang") === "si" || params.get("lang") === "en" ? params.get("lang") : savedLang || "en";
  let currentTheme =
    savedTheme ||
    (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");

  let pathwaysDoc = null;
  let indexData = null;

  function esc(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", currentTheme);
    themeBtn.setAttribute("aria-pressed", String(currentTheme === "light"));
    themeIcon.textContent = currentTheme === "light" ? "☾" : "☀";
    const span = themeBtn.querySelector("[data-i18n]");
    if (span) {
      const k = currentTheme === "light" ? "themeNight" : "themeDay";
      span.setAttribute("data-i18n", k);
      span.textContent = I18N[currentLang][k];
    }
    try { localStorage.setItem("dhammaatlas_theme", currentTheme); } catch (_) {}
  }

  function render() {
    if (!pathwaysDoc || !indexData) return;
    const dict = I18N[currentLang];
    const si = currentLang === "si";
    const cMap = new Map((indexData.concepts || []).map((c) => [c.id, c]));
    const jMap = new Map((indexData.jatakas || []).filter((j) => j.id).map((j) => [j.id, j]));
    const pMap = new Map((indexData.places || []).map((p) => [p.id, p]));

    listEl.innerHTML = (pathwaysDoc.pathways || [])
      .map((pw, idx) => {
        const conceptHtml = pw.concepts
          .map((id) => {
            const c = cMap.get(id);
            if (!c) return "";
            const label = si ? `${c.si} (${c.pi})` : `${c.en} (${c.pi})`;
            const href = `https://dhamma-atlas-tipitaka.web.app/?node=${encodeURIComponent(id)}&lang=${currentLang}`;
            return `<a class="path-pill" href="${href}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
          })
          .join("");

        const jatakaHtml = pw.jatakas
          .map((id) => {
            const j = jMap.get(id);
            if (!j) return "";
            const label = si ? `${j.si} (${id.toUpperCase()})` : `${j.en} (${id.toUpperCase()})`;
            const href = `https://dhamma-atlas-jataka.web.app/?story=${encodeURIComponent(id)}&lang=${currentLang}`;
            return `<a class="path-pill" href="${href}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
          })
          .join("");

        const placeHtml = pw.places
          .map((id) => {
            const p = pMap.get(id);
            if (!p) return "";
            const label = si ? p.si : p.en;
            const href = `https://dhamma-atlas-historical.web.app/?place=${encodeURIComponent(id)}&lang=${currentLang}`;
            return `<a class="path-pill" href="${href}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
          })
          .join("");

        const s = pw.sutta_ref;
        const extraCouncil =
          pw.id === "textual_transmission"
            ? `<a href="https://dhamma-atlas-historical.web.app/?layer=councils&lang=${currentLang}" target="_blank" rel="noopener noreferrer">${esc(dict.openCouncilOverlay)}</a>`
            : "";

        return `
          <article class="path-card" id="${esc(pw.id)}">
            <p class="eyebrow">0${idx + 1} · ${esc(si ? pw.title_en : pw.title_si)}</p>
            <h2>${esc(si ? pw.title_si : pw.title_en)}</h2>
            <p class="path-summary">${esc(si ? pw.summary_si : pw.summary_en)}</p>
            <div class="pillar-cols">
              <div class="pillar-col">
                <h3>${esc(dict.colConcepts)}</h3>
                <div class="pill-stack">${conceptHtml}</div>
              </div>
              <div class="pillar-col">
                <h3>${esc(dict.colJatakas)}</h3>
                <div class="pill-stack">${jatakaHtml}</div>
              </div>
              <div class="pillar-col">
                <h3>${esc(dict.colPlaces)}</h3>
                <div class="pill-stack">${placeHtml}</div>
              </div>
            </div>
            <div class="sutta-bar">
              <span><strong>${esc(dict.primarySutta)}</strong> <a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(si ? s.label_si : s.label_en)} ↗</a> · <code>dhamma:tipitaka/${esc(s.uid)}</code></span>
              ${extraCouncil}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function applyLang(lang) {
    currentLang = lang === "si" ? "si" : "en";
    root.setAttribute("lang", currentLang);
    const dict = I18N[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    langButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === currentLang)));
    applyTheme(currentTheme);
    render();
    try { localStorage.setItem("dhammaatlas_lang", currentLang); } catch (_) {}
  }

  langButtons.forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
  themeBtn.addEventListener("click", () => applyTheme(currentTheme === "light" ? "dark" : "light"));
  if (printBtn) printBtn.addEventListener("click", () => window.print());

  async function boot() {
    applyLang(currentLang);
    const [pwRes, idxRes] = await Promise.all([
      fetch("./pathways.json", { cache: "no-cache" }),
      fetch("../search-index.json", { cache: "no-cache" }),
    ]);
    pathwaysDoc = await pwRes.json();
    indexData = await idxRes.json();
    render();
  }

  boot().catch(() => {
    listEl.textContent = "Unable to load study pathways.";
  });
})();
