
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { paginaHtml } from "../src/pagina.ts";

function dictKeys(lang: string): string[] {
  const start = paginaHtml.indexOf(lang + ":{");
  assert.ok(start >= 0, lang + " dictionary missing");
  const rest = paginaHtml.slice(start + lang.length + 1);
  const end = rest.indexOf("},\n");
  const parsed = JSON.parse(rest.slice(0, end + 1));
  for (const [k, v] of Object.entries(parsed)) assert.ok(typeof v === "string" && v.trim().length > 0, lang + "." + k + " empty");
  return Object.keys(parsed).sort();
}
test("en/pt/es dictionaries share the exact same key set", () => {
  const en = dictKeys("en");
  assert.ok(en.length >= 15);
  assert.deepEqual(dictKeys("pt"), en);
  assert.deepEqual(dictKeys("es"), en);
});
test("page has selector, EN default, localStorage, no external resources", () => {
  for (const l of ["en", "pt", "es"]) assert.ok(paginaHtml.includes('data-lang="' + l + '"'));
  assert.ok(paginaHtml.includes('localStorage.getItem("ara1517-lang")||"en"'));
  assert.ok(paginaHtml.includes('<html lang="en">'));
  assert.ok(!paginaHtml.includes("https://"), "no CDN/external");
});
test("the 3 READMEs exist and link to each other at the top", () => {
  const files = ["README.md", "README.pt-BR.md", "README.es.md"];
  for (const f of files) {
    assert.ok(existsSync(new URL("../" + f, import.meta.url)), f + " missing");
    const text = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    const head = text.slice(0, 1400);
    for (const other of files) if (other !== f) assert.ok(head.includes(other), f + " must link " + other);
    assert.ok(text.includes("assets/demo.gif"));
    assert.ok(text.includes("127.0.0.1:15170"));
  }
});
