# Nexo Comercial

**Painel demonstrativo de inteligência comercial e análise de CRM.**

O Nexo Comercial é um projeto de portfólio que transforma movimentações de leads em indicadores operacionais, análises de conversão e ferramentas de acompanhamento comercial.

A demonstração pública utiliza exclusivamente dados fictícios e uma API simulada compatível com as rotas utilizadas do Kommo. Nenhuma conta real de CRM, campanha ou cliente é conectada.

## Demonstração

O ambiente público foi pensado para exploração. É possível navegar pelos indicadores, filtrar períodos e campanhas, consultar registros e experimentar alterações nas fichas.

**Importante:** as alterações são feitas somente na instância simulada e ficam temporariamente em memória. A demonstração não utiliza banco persistente. Como o ambiente é compartilhado, alterações feitas por um visitante podem aparecer para outros visitantes até que a instância seja reiniciada ou redeployada. Os dados são recriados no início do processo.

## Funcionalidades

- Visão consolidada de desempenho comercial.
- Análise de funil por campanha e etapa.
- Indicadores de volume, conversão e tempo de avanço.
- Filtros por período e campanha.
- Base de leads com pesquisa e detalhamento.
- Edição simulada de etapa, responsáveis e informações da ficha.
- Histórico de movimentações e registro de alterações.
- Análise de abordagens e leads sem retorno.
- Relatórios e exportação de dados.
- Mural de indicadores e visualizações geográficas.
- Tema claro e escuro.

Alguns recursos que dependem de serviços externos, como importação de investimento de anúncios e sincronização com agendas reais, não são ativados na demonstração.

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

O código mantém módulos separados para regras de negócio, normalização de leads, métricas, tráfego, abordagens, armazenamento e comunicação com a API do CRM.

## Tecnologias

- Node.js e Express.
- JavaScript.
- HTML e CSS com Tailwind CSS.
- API REST compatível com os endpoints utilizados do Kommo CRM.
- Render para hospedagem da demonstração.
- GitHub Actions para testes automatizados.

## Executar localmente

Requisitos: Node.js 18 ou superior.

```bash
git clone https://github.com/diogocoding/hubcomercial-saude-copia.git
cd hubcomercial-saude-copia/server
npm install
npm run start:demo
```

Acesse [http://localhost:3001](http://localhost:3001).

O comando inicia o CRM simulado e a API do painel. Não é necessário informar tokens, credenciais ou conectar serviços externos.

## Testes

Na raiz do repositório:

```bash
npm install
npm test
```

Os testes automatizados verificam regras e comportamentos da aplicação sem acessar contas externas.

## Segurança e limites da demonstração

- Os registros são fictícios e gerados pelo simulador.
- A demonstração não recebe credenciais de produção.
- As operações de escrita afetam somente dados em memória.
- Não há persistência entre reinicializações.
- Integrações externas não são conectadas no ambiente público.
- O ambiente público é compartilhado e deve ser tratado como sandbox.

## Estrutura do projeto

| Diretório | Responsabilidade |
|---|---|
| `client/` | Interface, telas, estilos e recursos visuais |
| `server/` | API, regras de negócio, métricas e integrações |
| `server/dev/` | CRM simulado e inicialização do modo demonstração |
| `docs/` | Documentação técnica |
| `.github/workflows/` | Automação de testes |

## Sobre o projeto

Desenvolvido como projeto independente de portfólio para demonstrar integração com APIs REST, modelagem de dados, análise de processos comerciais, construção de dashboards e automação de testes.

**Repositório:** [github.com/diogocoding/hubcomercial-saude-copia](https://github.com/diogocoding/hubcomercial-saude-copia)
