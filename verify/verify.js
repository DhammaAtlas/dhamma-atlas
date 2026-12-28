(() => {
  const I18N = {
    en: {
      brandSub: "Quote & Citation Verifier",
      navPortal: "Portal",
      navPathways: "Pathways",
      navDaily: "Daily Study",
      navDev: "Developers",
      themeDay: "Parchment",
      themeNight: "Obsidian",
      ledgerHeading: "Documented Misattributions Ledger (18 Entries)",
      ledgerSub: "Click any quote to inspect its origin & canonical parallel",
      eyebrow: "Evidence-First Verification · Zero Hallucination",
      heroTitle: "Is This Really in the Canon?",
      heroLead:
        'Paste a viral "Buddha said…" quote, a Pāli or Sinhala passage, a sutta reference (like MN10 or AN3.65), a Jātaka ID, or a dhamma: URN. DhammaAtlas checks our curated 18-entry misattribution ledger, resolves exact verified citations, and highlights attested canonical concepts.',
      inputLabel: "Paste quote, passage, sutta code, or citation ID",
      placeholder: 'e.g. "Holding on to anger is like drinking poison..." or "MN10" or "dhamma:jataka/ja28" or "තණ්හා සහ දුක්ඛ"',
      btnVerify: "Verify Passage",
      btnShare: "Copy Share Link",
      btnShareCopied: "Link Copied!",
      btnClear: "Clear",
      tryLabel: "Try an example:",
      loading: "Loading verification indexes…",
      footerNote:
        "Checks run 100% locally in your browser against DhammaAtlas's quote-free verified indexes. Absence from this index never proves absence from Buddhist literature — always inspect the primary source.",
      tagVerified: "Verified DhammaAtlas Reference",
      tagSutta: "Verified Pāli Sutta Reference",
      tagFake: "Not in the Pāli Canon · Misattributed",
      tagParaphrase: "Distorted / Loose Paraphrase",
      tagNoMatch: "No Direct Match in Local Index",
      openExplorer: "Open verified record in explorer ↗",
      originLabel: "Documented origin:",
      siNoteLabel: "සිංහල සටහන:",
      closestRef: "Closest verified canonical reference:",
      conceptsHeading: "Inspect Primary Tipiṭaka Receipts for These Terms",
      conceptsBody: "Each link opens the exact verified concept dossier and Tipitaka.lk primary-source receipts in Tipiṭaka Cosmos.",
      noMatchHeading: "Not Matched in Misattributions Ledger or Indexed Entities",
      noMatchTry: "Try searching directly on Tipiṭaka Cosmos, Tipitaka.lk, or SuttaCentral for verbatim full-text lookup.",
    },
    si: {
      brandSub: "උපුටා දැක්වීම් සහ පාඨ සත්‍යාපනය",
      navPortal: "ද්වාරය",
      navPathways: "අධ්‍යයන මාර්ග",
      navDaily: "දෛනික අධ්‍යයනය",
      navDev: "සංවර්ධකයින්",
      themeDay: "පුස්කොළ",
      themeNight: "අඳුරු",
      ledgerHeading: "වාර්තාගත වැරදි ආරෝපණ ලේඛනය (18)",
      ledgerSub: "මූලාශ්‍රය සහ පිටක සමාන්තරය බැලීමට ඕනෑම පාඨයක් තෝරන්න",
      eyebrow: "මූලාශ්‍ර-මූලික සත්‍යාපනය · ප්‍රබන්ධ රහිතයි",
      heroTitle: "මෙය සැබවින්ම ත්‍රිපිටකයේ තිබේද?",
      heroLead:
        "සමාජ මාධ්‍යවල පැතිරෙන 'බුදුන් වදාළ' උපුටා දැක්වීමක්, පාලි හෝ සිංහල පාඨයක්, සූත්‍ර යොමුවක් (උදා: MN10, AN3.65), ජාතක අංකයක් හෝ dhamma: URN එකක් මෙහි යොදන්න.",
      inputLabel: "පාඨය, සූත්‍ර යොමුව හෝ URN අංකය ඇතුළත් කරන්න",
      placeholder: 'උදා: "Holding on to anger..." හෝ "MN10" හෝ "dhamma:jataka/ja28" හෝ "තණ්හා සහ දුක්ඛ"',
      btnVerify: "පාඨය පරීක්ෂා කරන්න",
      btnShare: "සබැඳිය පිටපත් කරන්න",
      btnShareCopied: "සබැඳිය පිටපත් විය!",
      btnClear: "මකන්න",
      tryLabel: "උදාහරණ:",
      loading: "සත්‍යාපන සූචි පූරණය වෙමින් පවතී…",
      footerNote:
        "සියලු පරීක්ෂාවන් ඔබේ බ්‍රවුසරය තුළම 100% ප්‍රාදේශීයව ක්‍රියාත්මක වේ. මෙම සූචියේ නොමැති වීම ත්‍රිපිටකයේ නොමැති බව ඔප්පු නොකරයි — සැමවිටම මුල් පෙළ පරීක්ෂා කරන්න.",
      tagVerified: "සත්‍යාපිත DhammaAtlas යොමුව",
      tagSutta: "පාලි සූත්‍ර යොමුව",
      tagFake: "පාලි ත්‍රිපිටකයේ සඳහන් නොවේ · වැරදි ආරෝපණයකි",
      tagParaphrase: "විකෘති වූ / නිදහස් සාරාංශයකි",
      tagNoMatch: "ප්‍රාදේශීය සූචියේ සෘජු ගැළපීමක් නැත",
      openExplorer: "සත්‍යාපිත වාර්තාව විවෘත කරන්න ↗",
      originLabel: "වාර්තාගත මූලාශ්‍රය (EN):",
      siNoteLabel: "සිංහල සටහන:",
      closestRef: "ආසන්නතම සත්‍යාපිත පිටක යොමුව:",
      conceptsHeading: "මෙම ධර්ම පද සඳහා මුල් ත්‍රිපිටක යොමු පරීක්ෂා කරන්න",
      conceptsBody: "සෑම සබැඳියක්ම ත්‍රිපිටක කොස්මෝස්හි නිශ්චිත සංකල්ප වාර්තාව සහ Tipitaka.lk මූලාශ්‍ර විවෘත කරයි.",
      noMatchHeading: "වැරදි ආරෝපණ ලේඛනයේ හෝ සුචිගත ඇතුළත් කිරීම්වල හමු නොවීය",
      noMatchTry: "සම්පූර්ණ පෙළ සෙවීම සඳහා ත්‍රිපිටක කොස්මෝස්, Tipitaka.lk හෝ SuttaCentral භාවිතා කරන්න.",
    },
  };

  const DHP_VAGGAS = [
    [1, 20], [21, 32], [33, 43], [44, 59], [60, 75], [76, 89], [90, 99],
    [100, 115], [116, 128], [129, 145], [146, 156], [157, 166], [167, 178],
    [179, 196], [197, 208], [209, 220], [221, 234], [235, 255], [256, 272],
    [273, 289], [290, 305], [306, 319], [320, 333], [334, 359], [360, 382], [383, 423],
  ];

  const root = document.documentElement;
  const input = document.getElementById("verify-input");
  const runBtn = document.getElementById("verify-run");
  const shareBtn = document.getElementById("verify-share");
  const clearBtn = document.getElementById("verify-clear");
  const statusEl = document.getElementById("verify-status");
  const outputEl = document.getElementById("verify-output");
  const ledgerListEl = document.getElementById("ledger-list");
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
  let currentTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";

  let indexData = null;
  let ledgerData = null;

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

  function renderLedgerIndex() {
    if (!ledgerListEl || !ledgerData?.entries) return;
    const dict = I18N[currentLang];
    const si = currentLang === "si";
    ledgerListEl.innerHTML = ledgerData.entries
      .map((e) => {
        const isFake = e.status === "fake_unattested";
        const tag = isFake ? dict.tagFake : dict.tagParaphrase;
        return `<button type="button" class="ledger-row-btn" data-ledger-quote="${esc(e.quote)}" style="text-align:left;background:transparent;border:0;border-bottom:1px solid var(--line);padding:0.8rem 0;cursor:pointer;display:grid;gap:0.2rem;color:var(--ink);">
          <span style="font-size:0.72rem;font-weight:600;color:${isFake ? "#e58367" : "var(--gold)"};">${esc(tag)}</span>
          <span style="font-family:var(--font-serif);font-size:1.06rem;">“${esc(e.quote)}”</span>
          <span style="font-size:0.83rem;color:var(--muted);">${esc(si ? e.actual_origin_si : e.actual_origin_en)}</span>
        </button>`;
      })
      .join("");
    ledgerListEl.querySelectorAll("[data-ledger-quote]").forEach((btn) => {
      btn.addEventListener("click", () => {
        input.value = btn.dataset.ledgerQuote;
        verify();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function updateReadyStatus() {
    if (!indexData || !ledgerData) return;
    const total = indexData.counts.concepts + indexData.counts.jatakas + indexData.counts.places;
    statusEl.textContent =
      currentLang === "si"
        ? `සූදානම් · වැරදි ආරෝපණ පරීක්ෂා ${ledgerData.entries.length} + සුචිගත ඇතුළත් කිරීම් ${total}`
        : `Ready · ${ledgerData.entries.length} misattribution checks + ${total} indexed entries.`;
  }

  function applyLang(lang) {
    currentLang = lang === "si" ? "si" : "en";
    root.setAttribute("lang", currentLang);
    const dict = I18N[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    input.placeholder = dict.placeholder;
    langButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === currentLang)));
    applyTheme(currentTheme);
    updateReadyStatus();
    renderLedgerIndex();
    try {
      localStorage.setItem("dhammaatlas_lang", currentLang);
    } catch (_) {}
    if (input.value.trim()) verify();
  }

  function fold(text) {
    return String(text || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\u0d80-\u0dff\s:#._-]/gi, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function esc(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parsePaliSuttaRef(raw) {
    const cleaned = String(raw || "").trim().replace(/^dhamma:tipitaka\//i, "");
    const m = cleaned.match(/^(dn|mn|sn|an|ud|snp|iti|kp|dhp|thag|thig)\s*(\d+)(?:\.(\d+))?$/i);
    if (!m) return null;
    const prefix = m[1].toLowerCase();
    const a = Number(m[2]);
    const b = m[3] ? Number(m[3]) : null;
    if (prefix === "dn" && a >= 1 && a <= 34 && !b) return { uid: `dn${a}`, scSlug: `dn${a}`, labelEn: `Dīgha Nikāya ${a}`, labelSi: `දීඝ නිකාය ${a}` };
    if (prefix === "mn" && a >= 1 && a <= 152 && !b) return { uid: `mn${a}`, scSlug: `mn${a}`, labelEn: `Majjhima Nikāya ${a}`, labelSi: `මජ්ඣිම නිකාය ${a}` };
    if (prefix === "sn" && a >= 1 && a <= 56 && b && b <= 999) return { uid: `sn${a}.${b}`, scSlug: `sn${a}.${b}`, labelEn: `Saṃyutta Nikāya ${a}.${b}`, labelSi: `සංයුත්ත නිකාය ${a}.${b}` };
    if (prefix === "an" && a >= 1 && a <= 11 && b && b <= 999) return { uid: `an${a}.${b}`, scSlug: `an${a}.${b}`, labelEn: `Aṅguttara Nikāya ${a}.${b}`, labelSi: `අංගුත්තර නිකාය ${a}.${b}` };
    if (prefix === "ud" && a >= 1 && a <= 8 && b && b <= 10) return { uid: `ud${a}.${b}`, scSlug: `ud${a}.${b}`, labelEn: `Udāna ${a}.${b}`, labelSi: `උදාන පාළි ${a}.${b}` };
    if (prefix === "snp" && a >= 1 && a <= 5 && b && b <= 30) return { uid: `snp${a}.${b}`, scSlug: `snp${a}.${b}`, labelEn: `Sutta Nipāta ${a}.${b}`, labelSi: `සුත්ත නිපාතය ${a}.${b}` };
    if (prefix === "iti" && a >= 1 && a <= 112 && !b) return { uid: `iti${a}`, scSlug: `iti${a}`, labelEn: `Itivuttaka ${a}`, labelSi: `ඉතිවුත්තකය ${a}` };
    if (prefix === "kp" && a >= 1 && a <= 9 && !b) return { uid: `kp${a}`, scSlug: `kp${a}`, labelEn: `Khuddakapāṭha ${a}`, labelSi: `ඛුද්දකපාඨය ${a}` };
    if (prefix === "thag" && a >= 1 && a <= 21 && b && b <= 120) return { uid: `thag${a}.${b}`, scSlug: `thag${a}.${b}`, labelEn: `Theragāthā ${a}.${b}`, labelSi: `ථෙරගාථා ${a}.${b}` };
    if (prefix === "thig" && a >= 1 && a <= 16 && b && b <= 50) return { uid: `thig${a}.${b}`, scSlug: `thig${a}.${b}`, labelEn: `Therīgāthā ${a}.${b}`, labelSi: `ථෙරීගාථා ${a}.${b}` };
    if (prefix === "dhp" && a >= 1 && a <= 423 && !b) {
      const vagga = DHP_VAGGAS.find(([lo, hi]) => a >= lo && a <= hi);
      if (!vagga) return null;
      return {
        uid: `dhp${a}`,
        scSlug: `dhp${vagga[0]}-${vagga[1]}`,
        labelEn: `Dhammapada Verse ${a} (vv. ${vagga[0]}–${vagga[1]})`,
        labelSi: `ධම්මපදය ගාථා ${a} (${vagga[0]}–${vagga[1]})`,
      };
    }
    return null;
  }

  async function loadAll() {
    if (indexData && ledgerData) return;
    statusEl.textContent = I18N[currentLang].loading;
    const [idxRes, ledRes] = await Promise.all([
      fetch("../search-index.json", { cache: "no-cache" }),
      fetch("./misattributions.json", { cache: "no-cache" }),
    ]);
    indexData = await idxRes.json();
    ledgerData = await ledRes.json();
    updateReadyStatus();
    renderLedgerIndex();
  }

  function syncShareUrl(raw) {
    try {
      const next = new URL(window.location.href);
      if (raw && raw.length <= 280) next.searchParams.set("q", raw);
      else next.searchParams.delete("q");
      if (currentLang === "si") next.searchParams.set("lang", "si");
      else next.searchParams.delete("lang");
      window.history.replaceState(null, "", next.toString());
    } catch (_) {}
  }

  function resolveUrnOrId(raw) {
    const trimmed = raw.trim();
    const sutta = parsePaliSuttaRef(trimmed);
    if (sutta) {
      const scUrl = `https://suttacentral.net/${encodeURIComponent(sutta.scSlug)}`;
      return {
        kind: "sutta",
        urn: `dhamma:tipitaka/${sutta.uid}`,
        title: currentLang === "si" ? `${sutta.labelSi} (${sutta.labelEn})` : `${sutta.labelEn} (${sutta.labelSi})`,
        url: scUrl,
        extraUrl: "https://tipitaka.lk/",
        bibtex: `@misc{dhammaatlas_tipitaka_${sutta.uid.replace(/\./g, "_")},\n  title = {${sutta.labelEn}},\n  howpublished = {SuttaCentral / Buddha Jayanthi Tipiṭaka},\n  url = {${scUrl}},\n  note = {URN: dhamma:tipitaka/${sutta.uid}}\n}`,
      };
    }

    const urnMatch = trimmed.match(/^dhamma:(concept|jataka|place|tipitaka)\/([a-z0-9_#.-]+)$/i);
    const kind = urnMatch ? urnMatch[1].toLowerCase() : null;
    const id = (urnMatch ? urnMatch[2] : trimmed).toLowerCase();

    if ((!kind || kind === "concept") && indexData.concepts) {
      const c = indexData.concepts.find((x) => x.id === id);
      if (c) {
        return {
          kind: "concept",
          urn: `dhamma:concept/${c.id}`,
          title: `${c.en} · ${c.si} (${c.pi})`,
          url: `https://dhamma-atlas-tipitaka.web.app/?node=${c.id}&lang=${currentLang}`,
          bibtex: `@misc{dhammaatlas_concept_${c.id},\n  title = {${c.en} (${c.pi})},\n  author = {{DhammaAtlas}},\n  howpublished = {Tipiṭaka Cosmos Knowledge Graph},\n  url = {https://dhamma-atlas-tipitaka.web.app/?node=${c.id}},\n  note = {URN: dhamma:concept/${c.id}}\n}`,
        };
      }
    }
    if ((!kind || kind === "jataka") && indexData.jatakas) {
      const j = indexData.jatakas.find(
        (x) => (x.id && x.id.toLowerCase() === id) || (/^\d+$/.test(id) && x.n === Number(id))
      );
      if (j) {
        const verified = Boolean(j.id);
        return {
          kind: "jataka",
          verified,
          urn: verified ? `dhamma:jataka/${j.id}` : `dhamma:jataka/catalogue-${String(j.n).padStart(3, "0")}`,
          title: verified
            ? `${j.en} · ${j.si} (${j.id.toUpperCase()} / #${String(j.n).padStart(3, "0")})`
            : `Sinhala Catalogue #${String(j.n).padStart(3, "0")} · ${j.en || j.si} (Queued metadata slot)`,
          url: verified
            ? `https://dhamma-atlas-jataka.web.app/?story=${j.id}&lang=${currentLang}`
            : "https://dhamma-atlas-jataka.web.app/#library",
          bibtex: `@misc{dhammaatlas_jataka_${verified ? j.id : j.n},\n  title = {${j.en || j.si}},\n  author = {{DhammaAtlas}},\n  howpublished = {Jātaka Cosmos},\n  url = {${verified ? `https://dhamma-atlas-jataka.web.app/?story=${j.id}` : "https://dhamma-atlas-jataka.web.app/#library"}}\n}`,
        };
      }
    }
    if ((!kind || kind === "place") && indexData.places) {
      const p = indexData.places.find((x) => x.id === id);
      if (p) {
        return {
          kind: "place",
          urn: `dhamma:place/${p.id}`,
          title: `${p.en} · ${p.si} (${p.pi})`,
          meta: `${p.loc} · Archaeological status: ${p.as.replace(/_/g, " ")}`,
          url: `https://dhamma-atlas-historical.web.app/?place=${p.id}&lang=${currentLang}`,
          bibtex: `@misc{dhammaatlas_place_${p.id},\n  title = {${p.en} (${p.pl})},\n  author = {{DhammaAtlas}},\n  howpublished = {Buddhist Historical Atlas},\n  url = {https://dhamma-atlas-historical.web.app/?place=${p.id}},\n  note = {URN: dhamma:place/${p.id}; Status: ${p.as}}\n}`,
        };
      }
    }
    return null;
  }

  function matchMisattributions(norm) {
    const hits = [];
    for (const entry of ledgerData.entries) {
      const matched = entry.patterns.some((pat) => norm.includes(fold(pat)));
      if (matched) hits.push(entry);
    }
    return hits;
  }

  function scanCanonicalConcepts(raw, norm) {
    const rawNfc = raw.normalize("NFC").toLowerCase();
    const found = [];
    for (const c of indexData.concepts) {
      const candidates = [c.en, c.si, c.pi, ...(c.al || [])].filter((s) => s && s.length >= 3);
      let hit = false;
      for (const term of candidates) {
        const tf = fold(term);
        if (tf.length >= 4 && new RegExp(`(^|\\s)${tf.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\s|$)`).test(norm)) {
          hit = true;
          break;
        }
        if (/[\u0d80-\u0dff]/.test(term) && rawNfc.includes(term.normalize("NFC").toLowerCase())) {
          hit = true;
          break;
        }
      }
      if (hit) found.push(c);
    }
    return found.slice(0, 18);
  }

  async function verify() {
    const raw = input.value.trim();
    if (!raw) {
      outputEl.innerHTML = "";
      shareBtn.hidden = true;
      syncShareUrl("");
      return;
    }
    await loadAll();
    syncShareUrl(raw);
    shareBtn.hidden = raw.length > 280;

    const dict = I18N[currentLang];
    const si = currentLang === "si";
    const norm = fold(raw);
    const totalEntries = indexData.counts.concepts + indexData.counts.jatakas + indexData.counts.places;
    const blocks = [];

    // 1. Direct URN / Sutta Reference / ID resolution
    const resolved = resolveUrnOrId(raw);
    if (resolved) {
      const tag = resolved.kind === "sutta" ? dict.tagSutta : dict.tagVerified;
      blocks.push(`
        <article class="verdict verdict-verified">
          <span class="verdict-tag tag-verified">${esc(tag)}</span>
          <h2>${esc(resolved.title)}</h2>
          <p><strong>URN:</strong> <code>${esc(resolved.urn)}</code></p>
          ${resolved.meta ? `<p>${esc(resolved.meta)}</p>` : ""}
          <p>
            <a href="${esc(resolved.url)}" target="_blank" rel="noopener noreferrer">${esc(resolved.kind === "sutta" ? "Open on SuttaCentral ↗" : dict.openExplorer)}</a>
            ${resolved.extraUrl ? ` · <a href="${esc(resolved.extraUrl)}" target="_blank" rel="noopener noreferrer">Tipitaka.lk (BJT) ↗</a>` : ""}
          </p>
          <pre class="cite-pre">${esc(resolved.bibtex)}</pre>
        </article>
      `);
    }

    // 2. Viral / Misattributed Buddha Quote Check
    const misHits = matchMisattributions(norm);
    for (const m of misHits) {
      const isFake = m.status === "fake_unattested";
      blocks.push(`
        <article class="verdict ${isFake ? "verdict-fake" : "verdict-paraphrase"}">
          <span class="verdict-tag ${isFake ? "tag-fake" : "tag-paraphrase"}">${esc(
            isFake ? dict.tagFake : dict.tagParaphrase
          )}</span>
          <h2>“${esc(m.quote)}”</h2>
          ${
            si
              ? `<p><strong>${esc(dict.siNoteLabel)}</strong> ${esc(m.actual_origin_si)}</p>
                 <p><strong>${esc(dict.originLabel)}</strong> ${esc(m.actual_origin_en)}</p>`
              : `<p><strong>${esc(dict.originLabel)}</strong> ${esc(m.actual_origin_en)}</p>
                 <p><strong>${esc(dict.siNoteLabel)}</strong> ${esc(m.actual_origin_si)}</p>`
          }
          <p><strong>${esc(dict.closestRef)}</strong> <a href="${esc(m.closest_canonical.url)}" target="_blank" rel="noopener noreferrer">${esc(m.closest_canonical.ref)} ↗</a></p>
        </article>
      `);
    }

    // 3. Canonical Concept Scanner
    const concepts = scanCanonicalConcepts(raw, norm);
    if (concepts.length) {
      const countLabel = si
        ? `සත්‍යාපිත ධර්ම සංකල්ප ${concepts.length}ක් හඳුනාගැණිනි`
        : `${concepts.length} Attested Canonical Concept${concepts.length === 1 ? "" : "s"} Detected`;
      blocks.push(`
        <article class="verdict verdict-verified">
          <span class="verdict-tag tag-verified">${esc(countLabel)}</span>
          <h2>${esc(dict.conceptsHeading)}</h2>
          <p>${esc(dict.conceptsBody)}</p>
          <div class="concept-pills">
            ${concepts
              .map((c) => {
                const dpdWord = (c.al && c.al[0]) || c.id.replace(/_/g, " ");
                return `<span class="concept-pill"><a href="https://dhamma-atlas-tipitaka.web.app/?node=${encodeURIComponent(c.id)}&lang=${currentLang}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;color:inherit;"><strong>${esc(si ? c.si : c.en)}</strong> <span>${esc(c.pi)} · ${esc(si ? c.en : c.si)}</span></a> · <a href="https://dpdict.net/?q=${encodeURIComponent(dpdWord)}" target="_blank" rel="noopener noreferrer" style="font-size:0.78rem;">DPD ↗</a></span>`;
              })
              .join("")}
          </div>
        </article>
      `);
    }

    if (!blocks.length) {
      const noMatchDetail = si
        ? `මෙම පාඨය සුචිගත ඇතුළත් කිරීම් ${totalEntries} තුළ හෝ වැරදි ආරෝපණ ලේඛනයේ හමු නොවීය. මෙම සූචියේ නොමැති වීම ත්‍රිපිටකයේ නොමැති බව ඔප්පු නොකරයි.`
        : `This passage did not match a known viral misattribution, an exact dhamma: URN, a Pāli sutta code, or a canonical concept headword in our ${totalEntries}-entry index. Absence from this static index never proves absence from the full Tipiṭaka.`;
      blocks.push(`
        <article class="verdict verdict-paraphrase">
          <span class="verdict-tag tag-paraphrase">${esc(dict.tagNoMatch)}</span>
          <h2>${esc(dict.noMatchHeading)}</h2>
          <p>${esc(noMatchDetail)}</p>
          <p>${esc(dict.noMatchTry)} <a href="https://dhamma-atlas-tipitaka.web.app/" target="_blank" rel="noopener noreferrer">Tipiṭaka Cosmos ↗</a> · <a href="https://tipitaka.lk/" target="_blank" rel="noopener noreferrer">Tipitaka.lk ↗</a> · <a href="https://suttacentral.net/" target="_blank" rel="noopener noreferrer">SuttaCentral ↗</a></p>
        </article>
      `);
    }

    outputEl.innerHTML = blocks.join("");
  }

  langButtons.forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
  themeBtn.addEventListener("click", () => applyTheme(currentTheme === "light" ? "dark" : "light"));

  runBtn.addEventListener("click", verify);
  clearBtn.addEventListener("click", () => {
    input.value = "";
    outputEl.innerHTML = "";
    shareBtn.hidden = true;
    syncShareUrl("");
    input.focus();
  });
  shareBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      shareBtn.textContent = I18N[currentLang].btnShareCopied;
      setTimeout(() => {
        shareBtn.textContent = I18N[currentLang].btnShare;
      }, 1600);
    } catch (_) {}
  });
  document.querySelectorAll("[data-sample]").forEach((btn) => {
    btn.addEventListener("click", () => {
      input.value = btn.dataset.sample;
      verify();
    });
  });

  applyLang(currentLang);
  const initialQ = params.get("q");
  if (initialQ) {
    input.value = initialQ;
    verify();
  } else {
    loadAll();
  }
})();
