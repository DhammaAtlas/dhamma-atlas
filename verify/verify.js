(() => {
  const input = document.getElementById("verify-input");
  const runBtn = document.getElementById("verify-run");
  const clearBtn = document.getElementById("verify-clear");
  const statusEl = document.getElementById("verify-status");
  const outputEl = document.getElementById("verify-output");

  let indexData = null;
  let ledgerData = null;

  function fold(text) {
    return String(text || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\u0d80-\u0dff\s:#_-]/gi, " ")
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

  async function loadAll() {
    if (indexData && ledgerData) return;
    statusEl.textContent = "Loading verification indexes…";
    const [idxRes, ledRes] = await Promise.all([
      fetch("../search-index.json", { cache: "no-cache" }),
      fetch("./misattributions.json", { cache: "no-cache" }),
    ]);
    indexData = await idxRes.json();
    ledgerData = await ledRes.json();
    statusEl.textContent = `Ready · ${ledgerData.entries.length} misattribution checks + ${indexData.counts.concepts + indexData.counts.jatakas + indexData.counts.places} indexed entries.`;
  }

  function resolveUrnOrId(raw) {
    const trimmed = raw.trim();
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
          url: `https://dhamma-atlas-tipitaka.web.app/?node=${c.id}`,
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
            ? `https://dhamma-atlas-jataka.web.app/?story=${j.id}`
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
          url: `https://dhamma-atlas-historical.web.app/?place=${p.id}`,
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
      return;
    }
    await loadAll();
    const norm = fold(raw);
    const blocks = [];

    // 1. Direct URN / Citation resolution
    const resolved = resolveUrnOrId(raw);
    if (resolved) {
      blocks.push(`
        <article class="verdict verdict-verified">
          <span class="verdict-tag tag-verified">Verified DhammaAtlas Reference</span>
          <h2>${esc(resolved.title)}</h2>
          <p><strong>URN:</strong> <code>${esc(resolved.urn)}</code></p>
          ${resolved.meta ? `<p>${esc(resolved.meta)}</p>` : ""}
          <p><a href="${esc(resolved.url)}" target="_blank" rel="noopener noreferrer">Open verified record in explorer ↗</a></p>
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
          <span class="verdict-tag ${isFake ? "tag-fake" : "tag-paraphrase"}">${
            isFake ? "Not in the Pāli Canon · Misattributed" : "Distorted / Loose Paraphrase"
          }</span>
          <h2>“${esc(m.quote)}”</h2>
          <p><strong>Documented origin:</strong> ${esc(m.actual_origin_en)}</p>
          <p><strong>සිංහල සටහන:</strong> ${esc(m.actual_origin_si)}</p>
          <p><strong>Closest verified canonical reference:</strong> <a href="${esc(m.closest_canonical.url)}" target="_blank" rel="noopener noreferrer">${esc(m.closest_canonical.ref)} ↗</a></p>
        </article>
      `);
    }

    // 3. Canonical Concept Scanner
    const concepts = scanCanonicalConcepts(raw, norm);
    if (concepts.length) {
      blocks.push(`
        <article class="verdict verdict-verified">
          <span class="verdict-tag tag-verified">${concepts.length} Attested Canonical Concept${concepts.length === 1 ? "" : "s"} Detected</span>
          <h2>Inspect Primary Tipiṭaka Receipts for These Terms</h2>
          <p>Each link opens the exact verified concept dossier and Tipitaka.lk primary-source receipts in Tipiṭaka Cosmos.</p>
          <div class="concept-pills">
            ${concepts
              .map((c) => {
                const dpdWord = (c.al && c.al[0]) || c.id.replace(/_/g, " ");
                return `<span class="concept-pill"><a href="https://dhamma-atlas-tipitaka.web.app/?node=${encodeURIComponent(c.id)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;color:inherit;"><strong>${esc(c.en)}</strong> <span>${esc(c.pi)} · ${esc(c.si)}</span></a> · <a href="https://dpdict.net/?q=${encodeURIComponent(dpdWord)}" target="_blank" rel="noopener noreferrer" style="font-size:0.78rem;">DPD ↗</a></span>`;
              })
              .join("")}
          </div>
        </article>
      `);
    }

    if (!blocks.length) {
      blocks.push(`
        <article class="verdict verdict-paraphrase">
          <span class="verdict-tag tag-paraphrase">No Direct Match in Local Index</span>
          <h2>Not Matched in Misattributions Ledger or Indexed Entities</h2>
          <p>This passage did not match a known viral misattribution, an exact <code>dhamma:</code> URN, or a canonical concept headword in our 765-entry index. Remember: absence from this static index does not prove absence from the full Tipiṭaka.</p>
          <p>Try searching inside <a href="https://dhamma-atlas-tipitaka.web.app/" target="_blank" rel="noopener noreferrer">Tipiṭaka Cosmos ↗</a> or <a href="https://tipitaka.lk/" target="_blank" rel="noopener noreferrer">Tipitaka.lk ↗</a> for verbatim full-text lookup.</p>
        </article>
      `);
    }

    outputEl.innerHTML = blocks.join("");
  }

  runBtn.addEventListener("click", verify);
  clearBtn.addEventListener("click", () => {
    input.value = "";
    outputEl.innerHTML = "";
    input.focus();
  });
  document.querySelectorAll("[data-sample]").forEach((btn) => {
    btn.addEventListener("click", () => {
      input.value = btn.dataset.sample;
      verify();
    });
  });

  const initialQ = new URLSearchParams(window.location.search).get("q");
  if (initialQ) {
    input.value = initialQ;
    verify();
  } else {
    loadAll();
  }
})();
