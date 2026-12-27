(() => {
  const dateEl = document.getElementById("daily-date");
  const gridEl = document.getElementById("daily-grid");

  const now = new Date();
  const dayNum = Math.floor(now.getTime() / 86400000);
  dateEl.textContent = `Daily Verified Selection · ${now.toISOString().slice(0, 10)} (UTC)`;

  function esc(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function boot() {
    const res = await fetch("../search-index.json", { cache: "no-cache" });
    const data = await res.json();

    const concepts = data.concepts || [];
    const verifiedJatakas = (data.jatakas || []).filter((j) => j.id);
    const places = data.places || [];

    const concept = concepts[dayNum % concepts.length];
    const jataka = verifiedJatakas[dayNum % verifiedJatakas.length];
    const place = places[dayNum % places.length];

    const cards = [
      {
        kicker: "01 · Canonical Concept",
        title: concept.en,
        sub: `${concept.pi} · ${concept.si}`,
        urn: `dhamma:concept/${concept.id}`,
        desc: `Inspect verified cross-book attestations, semantic claims, and bilingual Tipitaka.lk receipts for ${concept.en} across 13 indexed Buddha Jayanthi Tipiṭaka books.`,
        url: `https://dhamma-atlas-tipitaka.web.app/?node=${encodeURIComponent(concept.id)}`,
        cta: "Open in Tipiṭaka Cosmos ↗",
        cite: `DhammaAtlas, "${concept.en} (${concept.pi})", Tipiṭaka Cosmos, URN: dhamma:concept/${concept.id}, https://dhamma-atlas-tipitaka.web.app/?node=${concept.id}`,
      },
      {
        kicker: `02 · Verified Jātaka (${jataka.id.toUpperCase()})`,
        title: jataka.en,
        sub: `${jataka.si} · ${jataka.pi}`,
        urn: `dhamma:jataka/${jataka.id}`,
        desc: `Sinhala Catalogue #${String(jataka.n).padStart(3, "0")}. Open the Puskola reader to inspect separated canonical Pāli stanzas, 1895 English commentary pins, and editorial artwork.`,
        url: `https://dhamma-atlas-jataka.web.app/?story=${encodeURIComponent(jataka.id)}`,
        cta: "Read in Jātaka Cosmos ↗",
        cite: `DhammaAtlas, "${jataka.en} (${jataka.pi})", Jātaka Cosmos, URN: dhamma:jataka/${jataka.id}, https://dhamma-atlas-jataka.web.app/?story=${jataka.id}`,
      },
      {
        kicker: "03 · Historical Site",
        title: place.en,
        sub: `${place.pi} · ${place.si}`,
        urn: `dhamma:place/${place.id}`,
        desc: `${place.loc}. Compare early canonical attestation, commentarial/chronicle tradition, and archaeological status (${place.as.replace(/_/g, " ")}).`,
        url: `https://dhamma-atlas-historical.web.app/?place=${encodeURIComponent(place.id)}`,
        cta: "Inspect on Historical Atlas ↗",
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
            <button type="button" class="btn btn-ghost" data-copy-idx="${i}">Copy Citation</button>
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
          btn.textContent = "Copied!";
          setTimeout(() => {
            btn.textContent = "Copy Citation";
          }, 1600);
        } catch (_) {}
      });
    });
  }

  boot().catch(() => {
    gridEl.textContent = "Unable to load daily verified selection.";
  });
})();
