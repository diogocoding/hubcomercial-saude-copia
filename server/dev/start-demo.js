// Inicializa uma demonstração isolada, sem serviços ou credenciais reais.
import { spawn } from "node:child_process";

const env = {
  ...process.env,
  DEMO_MODE: "true",
  MODO_LOCAL: "true",
  KOMMO_BASE_URL: process.env.KOMMO_BASE_URL || "http://127.0.0.1:4010/api/v4",
  KOMMO_TOKEN: process.env.KOMMO_TOKEN || "demo-local",
  PORTA_SIMULADO: process.env.PORTA_SIMULADO || "4010",
};

const simulator = spawn(process.execPath, ["dev/kommo-simulado.js"], {
  cwd: process.cwd(),
  env,
  stdio: "inherit",
});

let encerrando = false;
function encerrar(codigo = 0) {
  if (encerrando) return;
  encerrando = true;
  simulator.kill("SIGTERM");
  process.exit(codigo);
}
process.on("SIGTERM", () => encerrar(0));
process.on("SIGINT", () => encerrar(0));
simulator.on("exit", (codigo) => {
  if (!encerrando && codigo !== 0) {
    console.error("O CRM simulado foi encerrado inesperadamente.");
    encerrar(codigo || 1);
  }
});

async function aguardarSimulador() {
  for (let tentativa = 0; tentativa < 60; tentativa++) {
    try {
      const resposta = await fetch("http://127.0.0.1:4010/api/v4/account", {
        headers: { Authorization: "Bearer demo-local" },
      });
      if (resposta.ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error("O CRM simulado não iniciou dentro do tempo esperado.");
}

try {
  await aguardarSimulador();
  console.log("CRM simulado pronto. Iniciando o painel em modo demonstração.");
  await import("../server.js");
} catch (erro) {
  console.error(erro);
  encerrar(1);
}
