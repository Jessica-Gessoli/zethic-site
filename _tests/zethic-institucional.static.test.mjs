import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ler = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
// Regra de 12/10/2026 (hub), escopo revisto em 28/10/2026: a Zethic é uma empresa de tecnologia, automação e IA com quatro frentes.
// Pode Curtir é marca endossada, fora das frentes; Jéssica Gessoli não é frente, aparece só como "Quem fundou a Zethic".
// O corpo das páginas das frentes continua falando só da Zethic. A Quem somos pode citar a fundadora e o Pode Curtir.
const FRENTES = ["seguranca.html", "tecnologia.html", "atendimento.html", "financeiro.html", "privacidade.html"];

// O que pode citar as outras marcas: barra do grupo, menu, rodapé, razão social, controladora na política de privacidade e o e-mail atual.
const semObrigatorios = (html) => html
  .replace(/<!-- grupo:inicio -->[\s\S]*?<!-- grupo:fim -->/, "")
  .replace(/<!-- cabecalho:inicio -->[\s\S]*?<!-- cabecalho:fim -->/, "")
  .replace(/<footer[^>]*>[\s\S]*?<\/footer>/, "")
  .replace(/"legalName": "[^"]*"/g, "")
  .replace(/jessica\.gessoli@zethic\.net/g, "")
  .replace(/<p>A controladora dos dados é[\s\S]*?<\/p>/, "")
  // Ficha v1.5 (03/11/2026): a Zethic pode citar a Pode Curtir só como parceira de mídia em serviços de tecnologia.
  .replace(/<p class="parceria">[\s\S]*?<\/p>/g, "");

test("corpo das páginas das frentes fala só da Zethic", () => {
  for (const p of FRENTES) {
    const resto = semObrigatorios(ler(p)).replace(/jessicagessoli@gmail\.com/g, "");
    assert.doesNotMatch(resto, /j[ée]ssica|jessicagessoli|pode ?curtir|podecurtir/i, p);
  }
});

test("quem somos cita só a fundadora, sem o Pode Curtir e sem os serviços pessoais dela", () => {
  const resto = semObrigatorios(ler("quem-somos.html"));
  assert.match(resto, /fundada e é dirigida por Jéssica Gessoli, fundadora e diretora executiva/);
  assert.doesNotMatch(resto, /href="\/jessicagessoli/); // 28/10/2026: só a frase institucional, sem link
  assert.doesNotMatch(resto, /pode ?curtir|podecurtir/i); // 28/10/2026: Zethic e Pode Curtir separadas
  assert.doesNotMatch(resto, /mentoria|palestra|recoloca/i);
});

test("perguntas frequentes migraram para o Diagnóstico, com dados estruturados", () => {
  // 16/11/2026: as perguntas no Diagnóstico são conferidas no repositório jessicagessoli-site.
  assert.doesNotMatch(ler("index.html"), /FAQPage|id="perguntas"/);
});

// 07/11/2026 (aprovado pela Jéssica, "solucione tudo"): medição com consentimento em todas as páginas da Zethic,
// para saber qual página e qual campanha vendem. Antes, só nas páginas com ferramenta.
test("medição (Google Analytics) com consentimento em todas as páginas da Zethic e nas campanhas", () => {
  // 11/11/2026: diagnóstico e teste de golpe são da Jéssica Gessoli e passam a medir na propriedade dela (teste abaixo).
  const com = ["seguranca.html", "privacidade.html", "index.html", "quem-somos.html",
    "tecnologia.html", "atendimento.html", "financeiro.html", "comprar.html", "loja.html", "loja/obrigado/index.html", "para-o-seu-negocio.html",
    "ti-do-consultorio.html", "ti-da-contabilidade.html", "ti-da-advocacia.html", "ti-da-engenharia.html", "ti-do-rh.html", "ti-da-agencia.html", "ti-do-seu-negocio.html"];
  for (const p of com) {
    const h = ler(p);
    assert.match(h, /<script src="\/assets\/js\/medicao\.js" defer><\/script>/, p);
    assert.match(h, /data-preferencias-cookies/, p);
    assert.match(h, /script-src 'self'[^;]*https:\/\/www\.googletagmanager\.com/, p);
    assert.doesNotMatch(h, /Esta página não usa cookies\./, p);
  }
  assert.match(ler("privacidade.html"), /A medição de visitas \(Google Analytics\) existe nas páginas da Zethic e só funciona se você aceitar/);
});

// 11/11/2026 (pedido da Jéssica): o site Jéssica Gessoli mede no Google Analytics próprio (G-883BVBTM0E), só com aceite.
// Ficam sem medição as páginas que já eram "sem rastreador": teste de IA, copia e cola, conte o seu golpe e o aviso de cancelamento.
test("contato da home volta a uma coluna no celular", () => {
  assert.match(ler("assets/css/zethic.css"), /@media \(max-width:52rem\)\{\.home \.contact\{grid-template-columns:1fr\}\}/);
});

// 28/10/2026 (fronteiras entre as marcas): golpes, diagnóstico, governança e consultoria eram da Jéssica Gessoli.
// 20/11/2026 (decisão da Jéssica, plano G4): GRC, governança de IA e diagnósticos passam para a Zethic (pilar Segurança).
// Golpe (fora da simulação), consultoria, mentoria e mídia continuam fora das páginas da Zethic.
// Ficha v1.8 (03/11/2026): a LGPD entra na Zethic só como implantação técnica (consultoria segue com a Jéssica Gessoli).
test("páginas da Zethic não falam de golpes, governança, consultoria nem mídia", () => {
  const corpo = (p) => semObrigatorios(ler(p)).replace(/<script[\s\S]*?<\/script>/g, "").replace(/<head>[\s\S]*?<\/head>/, "");
  for (const p of ["index.html", "seguranca.html", "tecnologia.html", "atendimento.html", "financeiro.html"]) {
    // 06/11/2026 (decisão da Jéssica): a Zethic implanta e opera a plataforma de conscientização e de simulação de golpe.
    // Orientar sobre golpe continua com a Jéssica Gessoli; na Zethic, "golpe" só aparece como simulação.
    const semSimulacao = corpo(p).replace(/[Ss]imulaç(?:ão|ões) de golpe/g, "");
    assert.doesNotMatch(semSimulacao, /golpe|consultoria|[Mm]entoria|[Mm]ídia digital|[Ff]oto e vídeo/, p);
    for (const m of corpo(p).matchAll(/LGPD/g)) {
      const trecho = corpo(p).slice(Math.max(0, m.index - 160), m.index + 160);
      assert.match(trecho, /[Ii]mplant/, `${p}: LGPD só como implantação técnica`);
    }
  }
  assert.doesNotMatch(corpo("quem-somos.html"), /golpe|LGPD|consultoria|[Mm]entoria|[Mm]ídia digital/);
});

// 28/10/2026 (decisão da Jéssica): experiência como tempo de área ("Há 18 anos"), não ano de início,
// e o mercado é o Brasil inteiro (decisão de 25/10/2026), sem Campinas como local de atendimento.
// 16/11/2026: a parte da Jéssica Gessoli deste teste foi para Jessica-Gessoli/jessicagessoli-site (_tests/regras-da-marca).

// 28/10/2026 (decisão da Jéssica): currículos e kit de palestrante sem o título de fundadora e sem a Zethic como cargo.
// 28/10/2026 (fronteiras): o Caderno Copia e Cola é da Jéssica Gessoli e não oferece serviços da Zethic.
// 16/11/2026: currículos, kit de palestrante e cadernos saíram de zethic.net; os testes deles estão no jessicagessoli-site.

// 28/10/2026 (decisão da Jéssica): tráfego pago passa da Zethic (Crescer) para a Pode Curtir.
test("tráfego pago fica na Pode Curtir, fora da Zethic", () => {
  for (const p of ["index.html", "atendimento.html", "llms.txt", "_ferramentas/cabecalhos.py"]) assert.doesNotMatch(ler(p), /[Tt]ráfego pago|crescer#trafego/, p);
  // 12/11/2026: a página da Pode Curtir (com Tráfego pago) tem a fonte no repositório podecurtir-site.
});

// Ficha v1.5 (03/11/2026): a Pode Curtir aparece na Zethic só como parceira nos serviços de tecnologia,
// num parágrafo próprio que separa a mídia (Pode Curtir) da tecnologia (Zethic), numa proposta só.
test("Pode Curtir só como parceira de mídia nos serviços de tecnologia", () => {
  for (const p of ["atendimento.html"]) {
    const ps = ler(p).match(/<p class="parceria">[\s\S]*?<\/p>/g) || [];
    assert.ok(ps.length >= 1, p);
    // 20/12/2026 (decisão de 28/11): site, loja virtual, presença no Google e automação comercial são inteiros da Pode Curtir.
    for (const t of ps.filter((x) => !/^<p class="parceria">Site, loja virtual/.test(x))) {
      assert.match(t, /mídia fica[m]? com a Pode Curtir|mídia e ficam com a Pode Curtir/, p);
      assert.match(t, /tecnologia, com a Zethic/, p);
      assert.match(t, /Uma proposta só, com linhas separadas\./, p);
    }
  }
});

// Ficha v1.8 (03/11/2026): Conectar deixa claro que a Zethic não vende energia nem acesso à internet.
// Desde 06/11/2026 Conectar faz parte do pilar Tecnologia: TI e TO para indústria e agro e "No futuro".
test("Tecnologia: energia com parceiros, sem venda de energia nem de internet", () => {
  const h = ler("tecnologia.html");
  assert.match(h, /A Zethic não vende energia: integra e opera a tecnologia, com parceiros\./);
  assert.match(h, /A Zethic não vende acesso à internet\./);
  assert.doesNotMatch(h, /[Ss]tarlink|R\$ ?\d/);
  for (const id of ["industria-agro", "futuro", "energia", "cidades", "parceiros"]) assert.match(h, new RegExp(`id="${id}"`), id);
});

// Decisão da Jéssica em 06/11/2026: a Zethic fica só com tecnologia. Capacitação em IA e treinamento técnico são da
// Jéssica Gessoli. A frente Capacitar sai; a plataforma para curso e produto digital vai para Crescer, e /aconselhar
// só leva os links antigos para lá.
test("Zethic só tecnologia: sem frente Capacitar, sem treinamento e sem capacitação em IA", () => {
  for (const p of ["index.html", "quem-somos.html", "seguranca.html", "tecnologia.html", "atendimento.html", "financeiro.html", "privacidade.html", "llms.txt", "sitemap.xml", "_ferramentas/cabecalhos.py"]) {
    const h = ler(p);
    assert.doesNotMatch(h, /Treinamento técnico|Capacitação em IA|>Capacitar<|"Capacitar"|zethic\.net\/aconselhar|href="\/aconselhar/, p);
  }
  assert.match(ler("atendimento.html"), /<article class="svc" id="produto-digital">/);
  const r = ler("aconselhar.html");
  assert.match(r, /<meta http-equiv="refresh" content="0; url=\/atendimento#produto-digital">/);
  assert.match(r, /<meta name="robots" content="noindex, follow">/);
});

// Decisão da Jéssica em 06/11/2026: o site passa das frentes (Organizar, Proteger, Crescer, Conectar) para os 4 pilares
// (Segurança, Tecnologia, Atendimento, Financeiro). Os endereços antigos só redirecionam. As 14 linhas de serviço da
// lista dela ficam na Zethic; a Blindagem de contas é da Jéssica Gessoli (03/11/2026) e sai do site da Zethic.
test("4 pilares: endereços antigos redirecionam e as 14 linhas da Zethic estão no site", () => {
  for (const [antiga, nova] of [["proteger", "/seguranca"], ["organizar", "/tecnologia"], ["crescer", "/atendimento"], ["conectar", "/tecnologia#futuro"]]) {
    const r = ler(`${antiga}.html`);
    assert.match(r, new RegExp(`<meta http-equiv="refresh" content="0; url=${nova}">`), antiga);
    assert.match(r, /<meta name="robots" content="noindex, follow">/, antiga);
  }
  const linhas = {
    "seguranca.html": ["soc", "seguranca-gerenciada", "it-ot", "conscientizacao", "lgpd"],
    "tecnologia.html": ["automacao", "infraestrutura", "nuvem", "industria-agro", "futuro"],
    "atendimento.html": ["app", "whatsapp", "dados"], // 20/12/2026: #site virou #app (site é da Pode Curtir desde 28/11)
    "financeiro.html": ["auditoria", "gestao-financeira", "reforma-tributaria"],
  };
  for (const [p, ids] of Object.entries(linhas)) for (const id of ids) assert.match(ler(p), new RegExp(`id="${id}"`), `${p}#${id}`);
  assert.match(ler("seguranca.html"), /[Ss]imulaç(?:ão|ões) de golpe/);
  assert.match(ler("atendimento.html"), /CRM leve/);
  for (const p of ["index.html", "quem-somos.html", "seguranca.html", "tecnologia.html", "atendimento.html", "financeiro.html", "llms.txt", "_ferramentas/cabecalhos.py"]) {
    assert.doesNotMatch(ler(p).replace(/^#.*$/gm, ""), /[Bb]lindagem/, p);
  }
  const sitemap = ler("sitemap.xml");
  for (const s of ["seguranca", "tecnologia", "atendimento", "financeiro"]) assert.match(sitemap, new RegExp(`zethic\\.net/${s}<`), s);
  assert.doesNotMatch(sitemap, /zethic\.net\/(proteger|organizar|crescer|conectar)</);
});

// 06/11/2026: cadeias estratégicas. Portos e mineração na segurança de TI e TO, rastreio EUDR e rede privada
// no campo, Chegada ao Brasil como oferta atual, minerais críticos em "No futuro"; sem revenda de equipamento
// nem compra e venda de minério.
test("Cadeias estratégicas: portos, EUDR, Chegada ao Brasil e minerais críticos", () => {
  const seg = ler("seguranca.html");
  assert.match(seg, /portos e terminais, mineração, indústria e agro/);
  const tec = ler("tecnologia.html");
  assert.match(tec, /regra EUDR/);
  assert.match(tec, /provedor regional parceiro/);
  // 03/12/2026 (decisão da Jéssica): a Zethic passa a fornecer equipamento, com preço, garantia e fornecedor na proposta.
  assert.match(tec, /Os equipamentos podem vir pela Zethic, com preço, garantia e fornecedor escritos na proposta, ou ser comprados direto do fornecedor indicado/);
  assert.doesNotMatch(tec, /não revende equipamento/);
  assert.match(tec, /<h3>Chegada ao Brasil<\/h3>/);
  const futuro = tec.slice(tec.indexOf('id="futuro"'));
  assert.doesNotMatch(futuro, /id="parceiros"/, "Chegada ao Brasil é oferta atual, não 'No futuro'");
  assert.match(futuro, /id="minerais"/);
  assert.match(tec, /não compra nem vende minério/);
});

// 20/11/2026 (decisão da Jéssica, plano G4): a Zethic contrata e executa GRC, governança de IA e diagnósticos.
// Sem preço publicado; no menu dos pilares e na loja de pedido de proposta.
test("Segurança: Diagnóstico, GRC e governança de IA na Zethic", () => {
  const seg = ler("seguranca.html");
  const art = seg.match(/<article class="svc" id="grc">[\s\S]*?<\/article>/);
  assert.ok(art, "serviço na página Segurança");
  assert.match(art[0], /Diagnóstico de Cibersegurança e IA/);
  assert.match(art[0], /governança de IA/i);
  assert.doesNotMatch(art[0], /R\$/);
  assert.match(ler("_ferramentas/cabecalhos.py"), /\/seguranca#grc/);
  assert.match(ler("assets/js/zethic-loja.js"), /id: "grc"[^\n]*link: "\/seguranca#grc"/);
});
