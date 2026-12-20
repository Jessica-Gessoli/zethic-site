// 19/12/2026: página BUCHA, destino do funil Instagram/LinkedIn → WhatsApp. Uma oferta, um CTA.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ler = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const WA = "https://wa.me/5519981800221?text=BUCHA%3A%20preciso%20resolver%20uma%20bucha%20de%20TI%20na%20minha%20empresa.";

test("BUCHA: os dois botões abrem o WhatsApp com a mensagem pronta", () => {
  const h = ler("bucha.html");
  const links = [...h.matchAll(/<a [^>]*href="(https:\/\/wa\.me\/[^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, "&"));
  assert.equal(links.length, 2);
  for (const l of links) assert.equal(l, WA);
  assert.equal(decodeURIComponent(new URL(WA).searchParams.get("text")), "BUCHA: preciso resolver uma bucha de TI na minha empresa.");
});

test("BUCHA: endereço, indexação e regras da marca", () => {
  const h = ler("bucha.html");
  assert.match(h, /<title>Traz a bucha de TI pra mim \| Zethic<\/title>/);
  assert.match(h, /<link rel="canonical" href="https:\/\/zethic.net\/bucha">/);
  assert.match(h, /<meta name="robots" content="index, follow">/);
  assert.match(ler("sitemap.xml"), /zethic\.net\/bucha</);
  const corpo = h.replace(/<!--[\s\S]*?-->/g, "").replace(/<head>[\s\S]*?<\/head>/, "");
  assert.doesNotMatch(corpo, /R\$ ?\d+(?:[.,]\d+)? ?(?:por|\/) ?m[eê]s|[Pp]reço/, "sem preço");
  assert.doesNotMatch(corpo, /pode ?curtir|podecurtir/i, "só a marca Zethic");
  // 20/12/2026 (Jéssica, commit 345e13e): a trajetória cita "Porto, Rumo, Santander e Unimed" pelo nome.
  assert.match(corpo, /Porto, Rumo, Santander e Unimed\./);
  assert.doesNotMatch(corpo, /PME|pequena e m[eé]dia/i);
  assert.doesNotMatch(corpo, /em até \d+ (?:horas|minutos)/, "sem prazo de resposta prometido");
  assert.doesNotMatch(h, /<script>|<style>|https:\/\/(?!wa\.me|zethic\.net|www\.linkedin|www\.instagram|www\.googletagmanager|\*\.)/, "sem script inline nem recurso externo novo");
});

test("BUCHA: clique nos botões conta como lead na medição (com consentimento)", () => {
  const js = ler("assets/js/medicao.js");
  assert.match(js, /closest\('a\[data-cta\^="bucha"\]'\)/);
  assert.match(js, /if \(w\) evento\("generate_lead", \{ canal: "whatsapp"/);
  const h = ler("bucha.html");
  assert.match(h, /data-cta="bucha-topo"/);
  assert.match(h, /data-cta="bucha-fim"/);
  assert.match(h, /<script src="\/assets\/js\/medicao\.js" defer><\/script>/);
});
