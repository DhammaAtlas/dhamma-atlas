/**
 * Progressive-enhancement WebMCP pilot for DhammaAtlas (dhamma.lankaatlas.org).
 * Feature-detects window.toolManager and earlier modelContext implementations.
 * Safe no-op in unsupported browsers; exposes strictly read-only, input-validated research tools.
 */


export function createDhammaAtlasWebMcpTools({ fetchImpl = fetch } = {}) {
  const tools = [
    {
      name: "search_dhamma_catalogue",
      description: "Search the bilingual Pāli & Sinhala DhammaAtlas catalogue across canonical concepts, 550 Jātaka titles, and 30 historical sites.",
      readOnlyHint: true,
      annotations: { readOnlyHint: true },
      inputSchema: {
        type: "object",
        required: ["query"],
        properties: {
          query: { type: "string", minLength: 1, maxLength: 100 },
          limit: { type: "integer", minimum: 1, maximum: 20 },
        },
        additionalProperties: false,
      },
      async execute(args = {}) {
        const query = typeof args.query === "string" ? args.query.trim().slice(0, 100).toLowerCase() : "";
        if (!query) throw new Error("Non-empty query is required.");
        const limit = Number.isInteger(args.limit) ? Math.min(20, Math.max(1, args.limit)) : 10;
        const res = await fetchImpl("/search-index.json");
        if (!res.ok) throw new Error("Unable to load search index.");
        const index = await res.json();
        const entries = [...index.concepts, ...index.jatakas, ...index.places];
        const matches = entries
          .filter((item) => JSON.stringify(item).toLowerCase().includes(query))
          .slice(0, limit);
        return { query, source: "https://dhamma.lankaatlas.org/search-index.json", count: matches.length, results: matches };
      },
    },
    {
      name: "verify_buddha_quote",
      description: "Check a quote or sutta reference against the 40-entry verified DhammaAtlas misattributions ledger.",
      readOnlyHint: true,
      annotations: { readOnlyHint: true },
      inputSchema: {
        type: "object",
        required: ["query"],
        properties: {
          query: { type: "string", minLength: 2, maxLength: 200 },
        },
        additionalProperties: false,
      },
      async execute(args = {}) {
        const query = typeof args.query === "string" ? args.query.trim().slice(0, 200).toLowerCase() : "";
        if (query.length < 2) throw new Error("Query must be at least 2 characters.");
        const res = await fetchImpl("/verify/misattributions.json");
        if (!res.ok) throw new Error("Unable to load misattributions ledger.");
        const data = await res.json();
        const entries = Array.isArray(data) ? data : data.entries || [];
        const matches = entries.filter((e) => JSON.stringify(e).toLowerCase().includes(query)).slice(0, 5);
        return { query, source: "https://dhamma.lankaatlas.org/verify/", scope: data.scope_note, count: matches.length, matches };
      },
    },
  ];

  // Browser validation varies. Enforce the schema before reading any local asset.
  return tools.map((tool) => ({
    ...tool,
    async execute(input = {}) {
      const { properties, required = [] } = tool.inputSchema;
      if (!input || typeof input !== "object" || Array.isArray(input) ||
          required.some(key => !Object.hasOwn(input, key))) throw new Error("Invalid input");
      for (const [key, value] of Object.entries(input)) {
        if (!Object.hasOwn(properties, key)) throw new Error("Unknown field");
        const rule = properties[key];
        if (rule.type === "integer" ? !Number.isInteger(value) || value < rule.minimum || value > rule.maximum
          : typeof value !== "string" || value.length > rule.maxLength || (rule.enum && !rule.enum.includes(value))) {
          throw new Error("Invalid " + key);
        }
      }
      return tool.execute(input);
    },
  }));
}

export function registerDhammaAtlasWebMcp(targetContext) {
  const mc =
    targetContext ||
    (typeof window !== "undefined" && window.toolManager) ||
    (typeof document !== "undefined" && document.modelContext) ||
    (typeof navigator !== "undefined" && navigator.modelContext);
  if (!mc || typeof mc.registerTool !== "function") return false;
  let registered = false;
  for (const tool of createDhammaAtlasWebMcpTools()) {
    try {
      const { description, inputSchema, annotations } = tool;
      mc.registerTool({
        ...tool,
        naturalLanguageProperties: { description, inputSchema, annotations, outputSchema: { type: "object" } },
      });
      registered = true;
    } catch {
      // Ignore duplicate registration or unsupported browser edge cases
    }
  }
  return registered;
}

if (typeof window !== "undefined") {
  registerDhammaAtlasWebMcp();
}
