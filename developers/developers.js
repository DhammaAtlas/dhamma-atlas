(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");
  const citeInput = document.getElementById("cite-input");
  const citeRun = document.getElementById("cite-run");
  const citeOutput = document.getElementById("cite-output");
  const citeStatus = document.getElementById("cite-status");
  const citeCopy = document.getElementById("cite-copy");
  const fmtButtons = Array.from(document.querySelectorAll("[data-fmt]"));

  const DHP_VAGGAS = [
    [1, 20], [21, 32], [33, 43], [44, 59], [60, 75], [76, 89], [90, 99],
    [100, 115], [116, 128], [129, 145], [146, 156], [157, 166], [167, 178],
    [179, 196], [197, 208], [209, 220], [221, 234], [235, 255], [256, 272],
    [273, 289], [290, 305], [306, 319], [320, 333], [334, 359], [360, 382], [383, 423],
  ];

  let savedTheme = null;
  try { savedTheme = localStorage.getItem("dhammaatlas_theme"); } catch (_) {}
  let currentTheme =
    savedTheme ||
    (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");

  function applyTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", currentTheme);
    themeBtn.setAttribute("aria-pressed", String(currentTheme === "light"));
    themeIcon.textContent = currentTheme === "light" ? "☾" : "☀";
    themeLabel.textContent = currentTheme === "light" ? "Celestial" : "Parchment";
    try { localStorage.setItem("dhammaatlas_theme", currentTheme); } catch (_) {}
  }

  applyTheme(currentTheme);
  themeBtn.addEventListener("click", () => applyTheme(currentTheme === "light" ? "dark" : "light"));

  document.querySelectorAll("[data-copy-prev]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const pre = btn.previousElementSibling;
      if (!pre || !navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText(pre.textContent.trim());
        btn.textContent = "Copied!";
        setTimeout(() => { btn.textContent = "Copy"; }, 1500);
      } catch (_) {}
    });
  });

  function parseSutta(raw) {
    const cleaned = String(raw || "").trim().replace(/^dhamma:tipitaka\//i, "");
    const m = cleaned.match(/^(dn|mn|sn|an|ud|snp|iti|kp|dhp|thag|thig)\s*(\d+)(?:\.(\d+))?$/i);
    if (!m) return null;
    const p = m[1].toLowerCase();
    const a = Number(m[2]);
    const b = m[3] ? Number(m[3]) : null;
    if (p === "dn" && a >= 1 && a <= 34 && !b) return { uid: `dn${a}`, scSlug: `dn${a}`, title: `Dīgha Nikāya ${a}` };
    if (p === "mn" && a >= 1 && a <= 152 && !b) return { uid: `mn${a}`, scSlug: `mn${a}`, title: `Majjhima Nikāya ${a}` };
    if (p === "sn" && a >= 1 && a <= 56 && b && b <= 999) return { uid: `sn${a}.${b}`, scSlug: `sn${a}.${b}`, title: `Saṃyutta Nikāya ${a}.${b}` };
    if (p === "an" && a >= 1 && a <= 11 && b && b <= 999) return { uid: `an${a}.${b}`, scSlug: `an${a}.${b}`, title: `Aṅguttara Nikāya ${a}.${b}` };
    if (p === "ud" && a >= 1 && a <= 8 && b && b <= 10) return { uid: `ud${a}.${b}`, scSlug: `ud${a}.${b}`, title: `Udāna ${a}.${b}` };
    if (p === "snp" && a >= 1 && a <= 5 && b && b <= 30) return { uid: `snp${a}.${b}`, scSlug: `snp${a}.${b}`, title: `Sutta Nipāta ${a}.${b}` };
    if (p === "iti" && a >= 1 && a <= 112 && !b) return { uid: `iti${a}`, scSlug: `iti${a}`, title: `Itivuttaka ${a}` };
    if (p === "kp" && a >= 1 && a <= 9 && !b) return { uid: `kp${a}`, scSlug: `kp${a}`, title: `Khuddakapāṭha ${a}` };
    if (p === "thag" && a >= 1 && a <= 21 && b && b <= 120) return { uid: `thag${a}.${b}`, scSlug: `thag${a}.${b}`, title: `Theragāthā ${a}.${b}` };
    if (p === "thig" && a >= 1 && a <= 16 && b && b <= 50) return { uid: `thig${a}.${b}`, scSlug: `thig${a}.${b}`, title: `Therīgāthā ${a}.${b}` };
    if (p === "dhp" && a >= 1 && a <= 423 && !b) {
      const v = DHP_VAGGAS.find(([lo, hi]) => a >= lo && a <= hi);
      if (v) return { uid: `dhp${a}`, scSlug: `dhp${v[0]}-${v[1]}`, title: `Dhammapada Verse ${a} (vv. ${v[0]}–${v[1]})` };
    }
    return null;
  }

  let indexData = null;
  let activeFmt = "bibtex";
  let lastCitations = null;

  async function ensureIndex() {
    if (indexData) return indexData;
    const res = await fetch("../search-index.json", { cache: "no-cache" });
    indexData = await res.json();
    return indexData;
  }

  function buildCitationBundle(meta) {
    const year = "2026";
    const plain = `DhammaAtlas (${year}). "${meta.title}." ${meta.container}. URN: ${meta.urn}. ${meta.url}`;
    const bibtex = `@misc{${meta.key},\n  author = {{DhammaAtlas}},\n  title = {${meta.title}},\n  howpublished = {${meta.container}},\n  year = {${year}},\n  url = {${meta.url}},\n  note = {${meta.note}}\n}`;
    const ris = [
      "TY  - ELEC",
      "AU  - DhammaAtlas",
      `TI  - ${meta.title}`,
      `T2  - ${meta.container}`,
      `PY  - ${year}`,
      `UR  - ${meta.url}`,
      `N1  - ${meta.note}`,
      "ER  -",
    ].join("\n");
    const csl_json = JSON.stringify(
      {
        id: meta.key,
        type: "webpage",
        title: meta.title,
        "container-title": meta.container,
        author: [{ literal: "DhammaAtlas" }],
        issued: { "date-parts": [[2026]] },
        URL: meta.url,
        note: meta.note,
      },
      null,
      2
    );
    return { plain, bibtex, ris, csl_json };
  }

  function resolveMeta(raw, idx) {
    const s = parseSutta(raw);
    if (s) {
      return {
        key: `dhammaatlas_tipitaka_${s.uid.replace(/\./g, "_")}`,
        urn: `dhamma:tipitaka/${s.uid}`,
        title: s.title,
        container: "Pāli Tipiṭaka (SuttaCentral / Buddha Jayanthi Tipiṭaka)",
        url: `https://suttacentral.net/${s.scSlug}`,
        note: `URN: dhamma:tipitaka/${s.uid}`,
      };
    }

    const m = raw.trim().match(/^dhamma:(concept|jataka|place)\/([a-z0-9_]+)$/i);
    const kind = m ? m[1].toLowerCase() : null;
    const id = (m ? m[2] : raw.trim()).toLowerCase();

    if (!kind || kind === "concept") {
      const c = (idx.concepts || []).find((x) => x.id === id);
      if (c) {
        return {
          key: `dhammaatlas_concept_${c.id}`,
          urn: `dhamma:concept/${c.id}`,
          title: `${c.en} (${c.pi} / ${c.si})`,
          container: "DhammaAtlas Tipiṭaka Cosmos",
          url: `https://dhamma-atlas-tipitaka.web.app/?node=${c.id}`,
          note: `URN: dhamma:concept/${c.id}`,
        };
      }
    }
    if (!kind || kind === "jataka") {
      const j = (idx.jatakas || []).find((x) => x.id && x.id.toLowerCase() === id);
      if (j) {
        return {
          key: `dhammaatlas_jataka_${j.id}`,
          urn: `dhamma:jataka/${j.id}`,
          title: `${j.en} (${j.pi} / ${j.si})`,
          container: "DhammaAtlas Jātaka Cosmos",
          url: `https://dhamma-atlas-jataka.web.app/?story=${j.id}`,
          note: `URN: dhamma:jataka/${j.id}; Sinhala Catalogue #${String(j.n).padStart(3, "0")}`,
        };
      }
    }
    if (!kind || kind === "place") {
      const p = (idx.places || []).find((x) => x.id === id);
      if (p) {
        return {
          key: `dhammaatlas_place_${p.id}`,
          urn: `dhamma:place/${p.id}`,
          title: `${p.en} (${p.pl} / ${p.si})`,
          container: "DhammaAtlas Buddhist Historical Atlas",
          url: `https://dhamma-atlas-historical.web.app/?place=${p.id}`,
          note: `URN: dhamma:place/${p.id}; Archaeological status: ${p.as}`,
        };
      }
    }
    return null;
  }

  function renderCurrentFormat() {
    if (!lastCitations) return;
    citeOutput.textContent = lastCitations[activeFmt] || "";
  }

  async function generate() {
    const raw = citeInput.value.trim();
    if (!raw) return;
    try {
      const idx = await ensureIndex();
      const meta = resolveMeta(raw, idx);
      if (!meta) {
        lastCitations = null;
        citeStatus.textContent = `No verified match for "${raw}". Try dhamma:concept/nibbana, dhamma:jataka/ja28, dhamma:place/mandalay, or an3.65.`;
        citeOutput.textContent = "";
        return;
      }
      lastCitations = buildCitationBundle(meta);
      citeStatus.textContent = `Resolved ${meta.urn} · ${meta.title}`;
      renderCurrentFormat();
    } catch (_) {
      citeStatus.textContent = "Unable to load search-index.json right now.";
    }
  }

  citeRun.addEventListener("click", generate);
  citeInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") generate();
  });
  fmtButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFmt = btn.dataset.fmt;
      fmtButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.fmt === activeFmt)));
      renderCurrentFormat();
    });
  });
  document.querySelectorAll("[data-cite]").forEach((btn) => {
    btn.addEventListener("click", () => {
      citeInput.value = btn.dataset.cite;
      generate();
    });
  });
  citeCopy.addEventListener("click", async () => {
    if (!citeOutput.textContent || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(citeOutput.textContent);
      citeCopy.textContent = "Copied!";
      setTimeout(() => { citeCopy.textContent = "Copy"; }, 1500);
    } catch (_) {}
  });

  generate();
})();
