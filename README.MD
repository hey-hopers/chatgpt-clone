<p align="center">
  <img src="./server/.github/assets/header.png" alt="OpenAI" width="720">
</p>

<h1 align="center">ChatGPT Clone</h1>

<p align="center">
  Aplicacao fullstack de chat com React, Node.js, Express e integracao com a API da OpenAI.
</p>

<p align="center">
  <a href="#sobre">Sobre</a> |
  <a href="#funcionalidades">Funcionalidades</a> |
  <a href="#tecnologias">Tecnologias</a> |
  <a href="#como-executar">Como executar</a> |
  <a href="#api">API</a>
</p>

## Sobre

Este projeto e um clone simples do ChatGPT, dividido em duas aplicacoes:

- `server`: API Node.js/Express responsavel por receber prompts e chamar a OpenAI.
- `web`: interface React para conversar com o assistente.

O foco do projeto e demonstrar uma integracao fullstack clara, com configuracao por variaveis de ambiente, validacao basica de entrada e uma experiencia de chat responsiva.

## Funcionalidades

- Envio de prompts para a API da OpenAI.
- Historico local da conversa durante a sessao.
- Estado de carregamento enquanto a resposta e processada.
- Tratamento de erro quando o backend ou a API externa falham.
- Botao para iniciar um novo chat.
- Endpoint de health check para validar se o backend esta online.
- Layout responsivo para desktop e telas menores.

## Tecnologias

### Backend

- Node.js
- Express
- JavaScript
- Cors
- Dotenv
- OpenAI SDK
- Nodemon

### Frontend

- React
- JavaScript
- Axios
- Create React App

## Estrutura

```txt
.
+-- README.MD
+-- server
|   +-- .env.example
|   +-- package.json
|   +-- src
|       +-- app.js
|       +-- server.js
|       +-- config
|       +-- controllers
|       +-- models
|       +-- routes
+-- web
    +-- .env.example
    +-- package.json
    +-- src
        +-- api
        +-- components
        +-- styles
        +-- App.js
        +-- index.js
```

## Pre-requisitos

- Node.js instalado.
- npm instalado.
- Uma chave da API da OpenAI.

## Como Executar

Abra dois terminais: um para o backend e outro para o frontend.

### 1. Backend

```sh
cd server
npm install
copy .env.example .env
npm start
```

No macOS/Linux, use:

```sh
cp .env.example .env
```

Depois, edite o arquivo `server/.env`:

```env
OPEN_AI_KEY=sk-your-openai-key
PORT=5000
OPENAI_MODEL=text-davinci-003
OPENAI_TEMPERATURE=0.2
OPENAI_MAX_TOKENS=1000
```

Por padrao, o backend roda em:

```txt
http://localhost:5000
```

### 2. Frontend

```sh
cd web
npm install
copy .env.example .env
npm start
```

No macOS/Linux, use:

```sh
cp .env.example .env
```

O arquivo `web/.env` define a URL da API:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Por padrao, o React abre em:

```txt
http://localhost:3000
```

## Scripts

### Backend

```sh
npm start
```

Inicia o servidor com Node.

```sh
npm run dev
```

Inicia o servidor com Nodemon.

### Frontend

```sh
npm start
```

Inicia a aplicacao React em modo de desenvolvimento.

```sh
npm run build
```

Gera a build de producao.

```sh
npm test
```

Executa os testes configurados pelo Create React App.

## API

### Health Check

```http
GET /api/health
```

Resposta:

```json
{
  "status": "ok"
}
```

### Enviar Prompt

```http
POST /api/prompt
Content-Type: application/json
```

Body:

```json
{
  "prompt": "Explique React em poucas palavras."
}
```

Resposta de sucesso:

```json
{
  "success": true,
  "data": "React e uma biblioteca JavaScript para construir interfaces de usuario."
}
```

Resposta de erro:

```json
{
  "success": false,
  "error": "O campo prompt e obrigatorio."
}
```

## Observacoes

- O modelo padrao atual e `text-davinci-003`, configurado por `OPENAI_MODEL`.
- Nao publique arquivos `.env`; eles podem conter chaves privadas.
- Se o PowerShell bloquear `npm`, rode os comandos com `npm.cmd`, por exemplo: `npm.cmd run build`.

## Status

Build do frontend validada com:

```sh
npm.cmd run build
```

Health check do backend validado em ambiente local.
