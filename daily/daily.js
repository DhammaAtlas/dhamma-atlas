(() => {
  const I18N = {
    en: {
      brandSub: "Daily Verified Study",
      navPortal: "Portal",
      navPathways: "Pathways",
      navVerify: "Verify a Quote",
      navDev: "Developers",
      printBtn: "Print Handout",
      themeDay: "Parchment",
      themeNight: "Celestial",
      datePrefix: "Daily Verified Selection",
      heroTitle: "Today's Verified Study Trio",
      heroLead:
        "One canonical Tipiṭaka concept, one verified Jātaka story, and one classical South Asian historical site — selected deterministically each UTC day from DhammaAtlas's quote-free verified indexes.",
      footerNote: "Every card links straight to source-pinned primary receipts across Tipiṭaka Cosmos, Jātaka Cosmos, and Buddhist Historical Atlas.",
      kConcept: "01 · Canonical Concept",
      kJataka: "02 · Verified Jātaka",
      kPlace: "03 · Historical Site",
      ctaTipitaka: "Open in Tipiṭaka Cosmos ↗",
      ctaJataka: "Read in Jātaka Cosmos ↗",
      ctaHistorical: "Inspect on Historical Atlas ↗",
      copyCite: "Copy Citation",
      copied: "Copied!",
      loadErr: "Unable to load daily verified selection.",
    },
    si: {
      brandSub: "දෛනික සත්‍යාපිත අධ්‍යයනය",
      navPortal: "ද්වාරය",
      navPathways: "අධ්‍යයන මාර්ග",
      navVerify: "පාඨ පරීක්ෂාව",
      navDev: "සංවර්ධකයින්",
      printBtn: "පත්‍රිකාව මුද්‍රණය කරන්න",
      themeDay: "පුස්කොළ තේමාව",
      themeNight: "අඳුරු තේමාව",
      datePrefix: "දෛනික සත්‍යාපිත තේරීම",
      heroTitle: "අද දින සත්‍යාපිත අධ්‍යයන ත්‍රිත්වය",
      heroLead:
        "සම්මත ත්‍රිපිටක සංකල්පයක්, සත්‍යාපිත ජාතක කතාවක් සහ සම්භාව්‍ය බෞද්ධ ඓතිහාසික ස්ථානයක් — සෑම UTC දිනකම DhammaAtlas සත්‍යාපිත සූචියෙන් තෝරා ගැනේ.",
      footerNote: "සෑම කාඩ්පතක්ම ත්‍රිපිටක කොස්මෝස්, ජාතක කොස්මෝස් සහ ඓතිහාසික සිතියමෙහි මූලාශ්‍ර යොමු වෙත සෘජුවම සම්බන්ධ වේ.",
      kConcept: "01 · සම්මත ධර්ම සංකල්පය",
      kJataka: "02 · සත්‍යාපිත ජාතක කතාව",
      kPlace: "03 · ඓතිහාසික ස්ථානය",
      ctaTipitaka: "ත්‍රිපිටක කොස්මෝස් විවෘත කරන්න ↗",
      ctaJataka: "ජාතක කොස්මෝස්හි කියවන්න ↗",
      ctaHistorical: "ඓතිහාසික සිතියමේ බලන්න ↗",
      copyCite: "උපුටා දැක්වීම පිටපත්",
      copied: "පිටපත් විය!",
      loadErr: "දෛනික තේරීම පූරණය කිරීමට නොහැකි විය.",
    },
  };

  const root = document.documentElement;
  const dateEl = document.getElementById("daily-date");
  const gridEl = document.getElementById("daily-grid");
  const themeBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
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

  const now = new Date();
  const dayNum = Math.floor(now.getTime() / 86400000);
  const isoDate = now.toISOString().slice(0, 10);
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
    try {
      localStorage.setItem("dhammaatlas_theme", currentTheme);
    } catch (_) {}
  }

  function renderCards() {
    if (!indexData) return;
    const dict = I18N[currentLang];
    const si = currentLang === "si";
    dateEl.textContent = `${dict.datePrefix} · ${isoDate} (UTC)`;

    const concepts = indexData.concepts || [];
    const verifiedJatakas = (indexData.jatakas || []).filter((j) => j.id);
    const places = indexData.places || [];

    const concept = concepts[dayNum % concepts.length];
    const jataka = verifiedJatakas[dayNum % verifiedJatakas.length];
    const place = places[dayNum % places.length];

    const cards = [
      {
        kicker: dict.kConcept,
        title: si ? concept.si : concept.en,
        sub: si ? `${concept.pi} · ${concept.en}` : `${concept.pi} · ${concept.si}`,
        urn: `dhamma:concept/${concept.id}`,
        desc: si
          ? `බුද්ධ ජයන්ති ත්‍රිපිටක ග්‍රන්ථ හරහා ${concept.si} සංකල්පයේ සත්‍යාපිත මූලාශ්‍ර යොමු සහ Tipitaka.lk ද්විභාෂා පාඨ පරීක්ෂා කරන්න.`
          : `Inspect verified cross-book attestations, semantic claims, and bilingual Tipitaka.lk receipts for ${concept.en} across indexed Buddha Jayanthi Tipiṭaka books.`,
        url: `https://dhamma-atlas-tipitaka.web.app/?node=${encodeURIComponent(concept.id)}&lang=${currentLang}`,
        cta: dict.ctaTipitaka,
        cite: `DhammaAtlas, "${concept.en} (${concept.pi})", Tipiṭaka Cosmos, URN: dhamma:concept/${concept.id}, https://dhamma-atlas-tipitaka.web.app/?node=${concept.id}`,
      },
      {
        kicker: `${dict.kJataka} (${jataka.id.toUpperCase()})`,
        title: si ? jataka.si : jataka.en,
        sub: si ? `${jataka.pi} · ${jataka.en}` : `${jataka.si} · ${jataka.pi}`,
        urn: `dhamma:jataka/${jataka.id}`,
        desc: si
          ? `සිංහල නාමාවලි අංකය #${String(jataka.n).padStart(3, "0")}. පාලි ගාථා, අටුවා මූලාශ්‍ර සහ නූතන කියවීම් සාරාංශ වෙන් වෙන්ව බලන්න.`
          : `Sinhala Catalogue #${String(jataka.n).padStart(3, "0")}. Open the Puskola reader to inspect separated canonical Pāli stanzas, 1895 English commentary pins, and editorial artwork.`,
        url: `https://dhamma-atlas-jataka.web.app/?story=${encodeURIComponent(jataka.id)}&lang=${currentLang}`,
        cta: dict.ctaJataka,
        cite: `DhammaAtlas, "${jataka.en} (${jataka.pi})", Jātaka Cosmos, URN: dhamma:jataka/${jataka.id}, https://dhamma-atlas-jataka.web.app/?story=${jataka.id}`,
      },
      {
        kicker: dict.kPlace,
        title: si ? place.si : place.en,
        sub: `${place.pi} · ${place.pl}`,
        urn: `dhamma:place/${place.id}`,
        desc: si
          ? `${place.loc}. මුල් පිටක සාක්ෂි, අටුවා/වංශකථා සම්ප්‍රදාය සහ පුරාවිද්‍යාත්මක තත්ත්වය (${place.as.replace(/_/g, " ")}) සසඳා බලන්න.`
          : `${place.loc}. Compare early canonical attestation, commentarial/chronicle tradition, and archaeological status (${place.as.replace(/_/g, " ")}).`,
        url: `https://dhamma-atlas-historical.web.app/?place=${encodeURIComponent(place.id)}&lang=${currentLang}`,
        cta: dict.ctaHistorical,
        cite: `DhammaAtlas, "${place.en} (${place.pl})", Buddhist Historical Atlas, URN: dhamma:place/${place.id}, https://dhamma-atlas-historical.web.app/?place=${place.id}`,
      },
    ];

    gridEl.innerHTML = cards
      .map(
        (c, i) => `
        <article class="daily-card">
          <p class="eyebrow">${esc(c.kicker)}</p>
          <h2>${esc(c.title)}</h2>
          <p class="daily-sub">${esc(c.sub)}</p>
          <span class="urn-pill">${esc(c.urn)}</span>
          <p class="daily-desc">${esc(c.desc)}</p>
          <div class="card-actions">
            <a class="btn btn-primary" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(c.cta)}</a>
            <button type="button" class="btn btn-ghost" data-copy-idx="${i}">${esc(dict.copyCite)}</button>
          </div>
        </article>
      `
      )
      .join("");

    gridEl.querySelectorAll("[data-copy-idx]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const idx = Number(btn.dataset.copyIdx);
        try {
          await navigator.clipboard.writeText(cards[idx].cite);
          btn.textContent = dict.copied;
          setTimeout(() => {
            btn.textContent = dict.copyCite;
          }, 1600);
        } catch (_) {}
      });
    });
  }

  function applyLang(lang) {
    currentLang = lang === "si" ? "si" : "en";
    root.setAttribute("lang", currentLang);
    const dict = I18N[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    langButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === currentLang)));
    applyTheme(currentTheme);
    renderCards();
    try {
      localStorage.setItem("dhammaatlas_lang", currentLang);
    } catch (_) {}
  }

  langButtons.forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
  themeBtn.addEventListener("click", () => applyTheme(currentTheme === "light" ? "dark" : "light"));

  async function boot() {
    applyLang(currentLang);
    const res = await fetch("../search-index.json", { cache: "no-cache" });
    indexData = await res.json();
    renderCards();
  }

  boot().catch(() => {
    gridEl.textContent = I18N[currentLang].loadErr;
  });
})();
