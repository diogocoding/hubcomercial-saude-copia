# Nexo Comercial

<p align="center">
  <strong>Painel demonstrativo de inteligência comercial e análise de CRM</strong>
  <br />
  Uma aplicação de portfólio para explorar indicadores, funis, leads e movimentações comerciais em um ambiente totalmente fictício.
</p>

<p align="center">
  <a href="https://nexo-comercial-demo-kqck.onrender.com">Acessar demonstração</a>
  ·
  <a href="https://github.com/diogocoding/hubcomercial-saude-copia">Código-fonte</a>
</p>

---

## Demonstração online

**[Abrir o Nexo Comercial](https://nexo-comercial-demo-kqck.onrender.com)**

A aplicação está publicada no Render. Você pode navegar pelo painel, consultar indicadores, filtrar informações e experimentar alterações nos registros fictícios.

> **Aviso sobre o ambiente público:** esta é uma sandbox compartilhada. Os dados são simulados e mantidos temporariamente em memória. Alterações feitas por visitantes podem ficar visíveis para outras pessoas até uma reinicialização ou novo deploy. Não há persistência em banco de dados nem conexão com contas reais de CRM.

## Visão geral

O Nexo Comercial demonstra como dados de movimentação comercial podem ser organizados em indicadores operacionais e análises de acompanhamento. O projeto reúne interface web, API própria e um simulador de CRM para permitir a exploração sem credenciais ou serviços externos.


### Capturas da demonstração

As imagens abaixo foram capturadas diretamente da versão pública do Nexo Comercial e mostram telas reais do ambiente de demonstração.

| Visão geral do painel | Tráfego e campanhas |
|---|---|
| ![Dashboard do Nexo Comercial](docs/images/01-dashboard.webp) | ![Análise de tráfego e campanhas](docs/images/02-campanhas.webp) |

| Base de leads | Ficha de lead fictícia |
|---|---|
| ![Base de leads](docs/images/03-leads.webp) | ![Detalhes de uma ficha de lead fictícia](docs/images/04-ficha-lead.webp) |

### Funcionalidades

- Visão consolidada de desempenho comercial.
- Análise de funil por campanha e etapa.
- Indicadores de volume, conversão e tempo de avanço.
- Filtros por período e campanha.
- Pesquisa, consulta e detalhamento de leads.
- Edição simulada de etapas, responsáveis e informações das fichas.
- Histórico de movimentações e registro de alterações.
- Análise de abordagens e leads sem retorno.
- Relatórios e exportação de dados.
- Mural de indicadores e visualizações geográficas.
- Tema claro e escuro.

Recursos que dependem de serviços externos, como importação de investimento em anúncios e sincronização com agendas reais, permanecem desativados na demonstração.

## Tecnologias

| Camada | Tecnologias |
|---|---|
| Backend | Node.js, Express e JavaScript |
| Frontend | HTML, CSS, JavaScript e Tailwind CSS |
| Comunicação | API REST e adaptador de CRM simulado |
| Hospedagem | Render |
| Repositório e automação | GitHub e GitHub Actions |

## Arquitetura

```text
Navegador
   |
   v
Interface web (HTML, CSS e JavaScript)
   |
   v
API Node.js + Express
   |
   v
Adaptador de API CRM simulado
   |
   v
Base fictícia em memória
```

O código mantém módulos separados para regras de negócio, normalização de leads, métricas, tráfego, abordagens, armazenamento e comunicação com a API simulada.

## Executar localmente

**Requisito:** Node.js 18 ou superior.

```bash
git clone https://github.com/diogocoding/hubcomercial-saude-copia.git
cd hubcomercial-saude-copia/server
npm install
npm run start:demo
```

Depois, acesse [http://localhost:3001](http://localhost:3001).

O comando inicia o CRM simulado e a API do painel. Não é necessário configurar tokens, credenciais ou conectar serviços externos.

## Testes

Na raiz do repositório, execute:

```bash
npm install
npm test
```

Os testes automatizados verificam regras e comportamentos da aplicação sem acessar contas externas.

## Segurança e limites da demonstração

- Todos os registros apresentados são fictícios.
- Nenhuma conta real de CRM ou cliente está conectada.
- As operações de escrita afetam somente os dados simulados em memória.
- As alterações não são persistidas entre reinicializações.
- Integrações externas não são conectadas no ambiente público.
- O ambiente público é compartilhado e deve ser tratado como sandbox.

## Estrutura do projeto

| Diretório | Responsabilidade |
|---|---|
| `client/` | Interface, telas, estilos e recursos visuais |
| `server/` | API, regras de negócio e métricas |
| `server/dev/` | CRM simulado e inicialização do modo demonstração |
| `docs/` | Documentação técnica |
| `.github/workflows/` | Automação de testes |

## Sobre

Projeto independente de portfólio desenvolvido para demonstrar integração com APIs REST, modelagem e manipulação de dados, análise de processos comerciais, construção de dashboards e automação de testes.

**Links**

- **Aplicação:** https://nexo-comercial-demo-kqck.onrender.com
- **Repositório:** https://github.com/diogocoding/hubcomercial-saude-copia
- **Hospedagem:** [Render](https://render.com/)
