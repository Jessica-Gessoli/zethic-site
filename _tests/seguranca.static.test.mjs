import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ler = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");

test("security.txt tem contato oficial e validade em dia", () => {
  const s = ler(".well-known/security.txt");
  // 20/12/2026 (Jéssica): o Workspace de zethic.net está suspenso desde 03/12; o e-mail do site passou a ser jessicagessoli@gmail.com.
  assert.match(s, /^Contact: mailto:jessicagessoli@gmail\.com$/m);
  const exp = new Date(s.match(/^Expires: (.+)$/m)[1]);
  assert.ok(exp > new Date(), "security.txt vencido: atualize o campo Expires (máximo de 1 ano)");
});

test("configuração publica .well-known e esconde o material interno", () => {
  const c = ler("_config.yml");
  assert.match(c, /include:\s*\n\s*- \.well-known/);
  assert.match(c, /- campaigns/);
});
