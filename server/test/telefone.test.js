// Testes da comparação de telefones e da deduplicação de leads.
import test from "node:test";
import assert from "node:assert/strict";
import { chaveDoTelefone, normalizarLeads, marcarMesmaPessoaEmOutrasCampanhas } from "../leads.js";

test("o mesmo celular com e sem o nono dígito tem a mesma chave", () => {
  assert.equal(chaveDoTelefone("(10) 9000-0001"), "10990000001");
  assert.equal(chaveDoTelefone("(10) 99000-0001"), "10990000001");
  assert.equal(chaveDoTelefone("(10) 9000-0002"), chaveDoTelefone("(10) 99000-0002"));
});

test("com e sem código do país e com pontuação", () => {
  const base = chaveDoTelefone("10990000001");
  assert.equal(chaveDoTelefone("+55 10 99000-0001"), base);
  assert.equal(chaveDoTelefone("5510990000001"), base);
  assert.equal(chaveDoTelefone("551090000001"), base); // +55, sem o nono dígito
  assert.equal(chaveDoTelefone("(10) 99000-0001"), base);
  assert.equal(chaveDoTelefone("010 99000-0001"), base);
});

test("DDD 55 não é confundido com o código do país", () => {
  assert.equal(chaveDoTelefone("(55) 90000-0001"), "55900000001");
  assert.equal(chaveDoTelefone("+55 55 90000-0001"), "55900000001");
});

test("telefone fixo e números sem DDD", () => {
  assert.equal(chaveDoTelefone("(10) 3222-0001"), "1032220001"); // fixo: não ganha o 9
  assert.equal(chaveDoTelefone("9000-0001"), "990000001"); // celular antigo sem DDD
  assert.equal(chaveDoTelefone("99000-0001"), "990000001");
  assert.equal(chaveDoTelefone(""), "");
  assert.equal(chaveDoTelefone(null), "");
});

test("números diferentes continuam diferentes", () => {
  assert.notEqual(chaveDoTelefone("(10) 99000-0001"), chaveDoTelefone("(10) 99000-0002"));
  assert.notEqual(chaveDoTelefone("(10) 99000-0001"), chaveDoTelefone("(10) 99000-0003"));
});

// --- Deduplicação ---------------------------------------------------------------
const mapeamento = {
  campanhaPorFunil: new Map([[1, "REA-Q"], [2, "IR-Q"]]),
  etapaPorColuna: new Map([
    ["1:10", { chave: "CONTATO_INICIAL", nome: "Contato Inicial" }],
    ["2:20", { chave: "CONTATO_INICIAL", nome: "Contato Inicial" }],
  ]),
};
const bruto = (id, funil, telefone, nome) => ({
  id,
  pipeline_id: funil,
  status_id: funil === 1 ? 10 : 20,
  name: nome,
  created_at: 1_700_000_000 + id,
  custom_fields_values: telefone ? [{ field_code: "PHONE", field_name: "Telefone", values: [{ value: telefone }] }] : [],
});
const ids = (leads) => leads.map((l) => l.id).sort((a, b) => a - b);

test("duplicados por nono dígito ou +55 viram um lead só, o mais recente", () => {
  const leads = normalizarLeads(
    [
      bruto(1, 1, "(10) 9000-0001", "Pessoa Teste"), // 8 dígitos
      bruto(2, 1, "(10) 99000-0001", "Pessoa Teste 2"), // mesma pessoa
      bruto(3, 1, "+55 10 99000-0002", "Pessoa Teste"),
      bruto(4, 1, "(10) 9000-0002", "Pessoa Teste 3"),
      bruto(5, 1, "(10) 99000-0003", "Outra pessoa"),
    ],
    new Map(),
    mapeamento,
  );
  assert.deepEqual(ids(leads), [2, 4, 5]);
  assert.equal(leads.find((l) => l.id === 2).nome, "Pessoa Teste 2");
});

test("a mesma pessoa em campanhas diferentes continua nas duas", () => {
  const leads = normalizarLeads([bruto(1, 1, "(10) 9000-0001", "A"), bruto(2, 2, "(10) 99000-0001", "A")], new Map(), mapeamento);
  assert.deepEqual(ids(leads), [1, 2]);
});

test("telefone igual de antes e sem telefone continuam como antes", () => {
  const leads = normalizarLeads(
    [bruto(1, 1, "(10) 99000-0001", "A"), bruto(2, 1, "(10) 99000-0001", "A"), bruto(3, 1, "", "Sem telefone"), bruto(4, 1, "", "Sem telefone 2"), bruto(5, 1, "123", "Curto"), bruto(6, 1, "123", "Curto 2")],
    new Map(),
    mapeamento,
  );
  assert.deepEqual(ids(leads), [2, 3, 4, 5, 6]);
});

test("o telefone mostrado não muda, só a comparação", () => {
  const [lead] = normalizarLeads([bruto(1, 1, "(10) 9000-0001", "A")], new Map(), mapeamento);
  assert.equal(lead.telefone, "1090000001");
});

// --- Mesma pessoa em outra campanha -------------------------------------------------

const lead = (id, campanha, telefone, etapaNome = "Contato Inicial") => ({ id, campanha, telefone, etapaNome });

test("o mesmo telefone em outra campanha: cada lead aponta para o outro", () => {
  const leads = marcarMesmaPessoaEmOutrasCampanhas([
    lead(1, "REA-Q", "551090000001", "Protocolo Farmer"), // com +55 e sem o nono dígito
    lead(2, "IR-Q", "10990000001"), // o mesmo número
    lead(3, "IR-Q", "5510990000002"),
  ]);
  assert.deepEqual(leads[0].tambemEm, [{ id: 2, campanha: "IR-Q", etapa: "Contato Inicial" }]);
  assert.deepEqual(leads[1].tambemEm, [{ id: 1, campanha: "REA-Q", etapa: "Protocolo Farmer" }]);
  assert.deepEqual(leads[2].tambemEm, []);
});

test("mesma pessoa em três campanhas, telefones curtos e sem telefone", () => {
  const leads = marcarMesmaPessoaEmOutrasCampanhas([
    lead(1, "REA-Q", "10990000001"),
    lead(2, "IR-W", "10990000001"),
    lead(3, "IR-Q", "10990000001"),
    lead(4, "IR-Q", "123"),
    lead(5, "REA-Q", "123"),
    lead(6, "IR-Q", ""),
  ]);
  assert.deepEqual(leads[0].tambemEm.map((o) => o.campanha), ["IR-Q", "IR-W"]); // em ordem alfabética
  assert.deepEqual(leads[1].tambemEm.map((o) => o.id), [3, 1]);
  assert.deepEqual([leads[3].tambemEm, leads[4].tambemEm, leads[5].tambemEm], [[], [], []]);
});

test("na mesma campanha não há aviso (a deduplicação já juntou)", () => {
  const leads = marcarMesmaPessoaEmOutrasCampanhas([lead(1, "IR-Q", "10990000001"), lead(2, "IR-Q", "10990000001")]);
  assert.deepEqual([leads[0].tambemEm, leads[1].tambemEm], [[], []]);
  assert.deepEqual(marcarMesmaPessoaEmOutrasCampanhas([]), []);
});
