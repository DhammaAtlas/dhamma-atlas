import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { prefersMarkdown, handleRequest } from "../worker.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

test("robots.txt has no conflicting AI-training Allow rules and preserves search + sitemap", () => {
  const robots = readFileSync(join(root, "robots.txt"), "utf8");
  for (const trainingBot of ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "Bytespider", "CCBot"]) {
    assert.ok(!new RegExp(`User-agent:\\s*${trainingBot}\\b`, "i").test(robots), `Conflicting training bot found: ${trainingBot}`);
  }
  assert.match(robots, /User-agent:\s*Googlebot/i);
  assert.match(robots, /User-agent:\s*OAI-SearchBot/i);
  assert.match(robots, /Sitemap:\s*https:\/\/dhamma\.lankaatlas\.org\/sitemap\.xml/);
});

test("DhammaAtlas worker negotiates text/markdown and isolates HTML cache with Vary: Accept", async () => {
  assert.equal(prefersMarkdown("text/markdown"), true);
  assert.equal(prefersMarkdown("text/html, text/markdown;q=0.5"), false);
  assert.equal(prefersMarkdown("text/markdown;q=0"), false);

  const llms = readFileSync(join(root, "llms.txt"), "utf8");
  const mockEnv = {
    ASSETS: {
      async fetch(req) {
        const p = new URL(req.url).pathname;
        if (p === "/llms.txt") {
          return new Response(llms, { status: 200, headers: { "content-type": "text/plain; charset=utf-8" } });
        }
        return new Response("<!doctype html><html><body>DhammaAtlas</body></html>", {
          status: 200,
          headers: { "content-type": "text/html; charset=utf-8" },
        });
      },
    },
  };

  const mdRes = await handleRequest(new Request("https://dhamma.lankaatlas.org/", { headers: { Accept: "text/markdown" } }), mockEnv);
  assert.equal(mdRes.status, 200);
  assert.equal(mdRes.headers.get("content-type"), "text/markdown; charset=utf-8");
  assert.match(mdRes.headers.get("vary") || "", /\bAccept\b/i);
  assert.equal(mdRes.headers.get("link"), '<https://dhamma.lankaatlas.org/>; rel="canonical"');
  assert.equal(mdRes.headers.get("content-signal"), "search=yes, ai-input=yes, ai-train=no");
  const body = await mdRes.text();
  assert.match(body, /DhammaAtlas/);
  assert.ok(!/waha\x72aka/i.test(body), "Private name must not appear in negotiated Markdown");

  const htmlRes = await handleRequest(new Request("https://dhamma.lankaatlas.org/", { headers: { Accept: "text/html,*/*;q=0.8" } }), mockEnv);
  assert.equal(htmlRes.status, 200);
  assert.match(htmlRes.headers.get("content-type") || "", /text\/html/);
  assert.match(htmlRes.headers.get("vary") || "", /\bAccept\b/i);
});
