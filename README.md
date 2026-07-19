<div align="center">

# 🏎️ Minimal API com Fastify

[🇧🇷 Português](./README.md) • [🇺🇸 English](./README.en.md)

**Uma API REST minimalista em TypeScript usando Fastify para listar equipes e pilotos de Fórmula 1**

[![Node.js](https://img.shields.io/badge/Node.js-v20+-339933?style=flat-square&logo=node.js)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4+-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Fastify](https://img.shields.io/badge/Fastify-v5+-000000?style=flat-square&logo=fastify)](https://fastify.dev/)
[![License](https://img.shields.io/badge/License-ISC-yellow?style=flat-square)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=flat-square)](#)

[Features](#-features) • [Tech Stack](#-technologies) • [Installation](#-installation) • [API Endpoints](#-api-endpoints) • [Architecture](#-architecture)

</div>

---

## 📖 Description

Este projeto é uma **API REST minimalista com Node.js, TypeScript e Fastify**, desenvolvida como exercício prático do curso de Node.js da DIO.

A aplicação expõe endpoints simples para consulta de dados de Fórmula 1, focando em fundamentos de backend como:

- ✅ **Criação de rotas REST** com Fastify
- ✅ **Respostas JSON tipadas** com TypeScript
- ✅ **Uso de parâmetros de rota** (`/drivers/:id`)
- ✅ **Tratamento básico de erro** (retorno `404` quando o recurso não existe)
- ✅ **Configuração de CORS** para permitir consumo por aplicações cliente

Os dados são mantidos em memória em uma lista local no servidor para simplificar o entendimento da estrutura da API.

---

## 🚀 Features

| Feature | Description |
|---------|-------------|
| 🏁 **List Teams** | Retorna todas as equipes de Fórmula 1 cadastradas |
| 👨‍✈️ **List Drivers** | Retorna apenas os nomes dos pilotos |
| 🔎 **Get Driver by ID** | Busca um piloto/equipe pelo identificador na rota |
| ⚡ **Fastify Server** | Servidor HTTP rápido e enxuto com logging habilitado |
| 🔐 **Type-Safe** | Tipagem com TypeScript para parâmetros de rota |

---

## 🛠 Technologies

### Backend
- **[Node.js](https://nodejs.org/)** - Ambiente de execução JavaScript
- **[TypeScript](https://www.typescriptlang.org/)** - Superset tipado de JavaScript
- **[Fastify](https://fastify.dev/)** - Framework web focado em performance

### Libraries & Tools
- **[@fastify/cors](https://github.com/fastify/fastify-cors)** - Middleware de CORS
- **[TSX](https://tsx.is/)** - Execução de TypeScript em ambiente de desenvolvimento
- **[TSUP](https://tsup.egoist.dev/)** - Build/bundle do projeto TypeScript

### Development Tools
- **[TypeScript Compiler](https://www.typescriptlang.org/docs/handbook/compiler-options.html)** - Configuração e checagem estática

---

## 📂 Project Structure

```bash
src/
└── server.ts              # Entrypoint da API, rotas e dados em memória

.env                       # Variáveis de ambiente (usado no script de dev)
.gitignore                 # Arquivos ignorados pelo Git
package.json               # Dependências e scripts npm
tsconfig.json              # Configuração do TypeScript
```

### How It Fits Together

**Request Flow:**

```text
HTTP Request
    ↓
Fastify Server (src/server.ts)
    ↓
Route Handler (/teams, /drivers, /drivers/:id)
    ↓
In-memory data (teams[])
    ↓
JSON Response (200/404)
```

1. O `server.ts` inicializa o Fastify com logger e registra CORS.
2. As rotas `GET` recebem as requisições e acessam o array local `teams`.
3. A rota `GET /drivers/:id` valida a existência do registro e retorna `404` quando necessário.
4. As respostas são entregues em JSON com status HTTP apropriado.

---

## ⚙️ Installation

### Prerequisites
- **Node.js** (v18 ou superior)
- **npm** ou **yarn**

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/MayconDMS/Minimal-API-With-Fastify-DIO.git
cd Minimal-API-With-Fastify-DIO
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables (optional for dev scripts)**

Crie ou ajuste o arquivo `.env` na raiz:

```env
PORT=3333
```

> Observação: no código atual, a porta está fixa em `3333` no `server.listen(...)`.

---

## ▶ Running

### Development Mode (with auto-reload)
```bash
npm run start:watch
```

### Development Mode (single run)
```bash
npm run start:dev
```

### Production Build
```bash
npm run dist
npm run start:dist
```

Servidor disponível em:

```text
http://localhost:3333
```

---

## 📡 API Endpoints

### 1. List All Teams

**Endpoint:** `GET /teams`

**Description:** Retorna todas as equipes com base e piloto principal.

**Request:**
```bash
curl http://localhost:3333/teams
```

**Response (shape):**
```json
[
  {
    "teams": [
      {
        "id": 1,
        "team": "Red Bull Racing",
        "base": "Milton Keynes, England",
        "driver": "Max Verstappen"
      }
    ]
  }
]
```

**HTTP Status:** `200 OK`

---

### 2. List All Drivers

**Endpoint:** `GET /drivers`

**Description:** Retorna a lista com os nomes dos pilotos.

**Request:**
```bash
curl http://localhost:3333/drivers
```

**Response (shape):**
```json
[
  "Max Verstappen",
  "George Russell",
  "Charles Leclerc"
]
```

**HTTP Status:** `200 OK`

---

### 3. Get Driver by ID

**Endpoint:** `GET /drivers/:id`

**Description:** Busca um piloto/equipe pelo `id`.

**Parameters:**
| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `id` | number | Identificador da equipe/piloto | `1` |

**Request:**
```bash
curl http://localhost:3333/drivers/1
```

**Success Response:**
```json
{
  "id": 1,
  "team": "Red Bull Racing",
  "base": "Milton Keynes, England",
  "driver": "Max Verstappen"
}
```

**Not Found Response:**
```json
{
  "message": "Driver not found"
}
```

**HTTP Status:** `200 OK` | `404 Not Found`

---

## 🏗 Architecture

```mermaid
graph TB
    A["HTTP Request"]

    A --> B["Fastify Server<br/>src/server.ts"]

    B --> C{"Route"}

    C -->|GET /teams| D["Return teams array wrapped in object"]
    C -->|GET /drivers| E["Map teams to driver names"]
    C -->|GET /drivers/:id| F["Find by id in teams[]"]

    F -->|Found| G["200 OK + team/driver object"]
    F -->|Not Found| H["404 + Driver not found"]

    D --> I["JSON Response"]
    E --> I
    G --> I
    H --> I

    I --> A

    style A fill:#e1f5ff
    style B fill:#fff3e0
    style C fill:#f3e5f5
    style D fill:#e8f5e9
    style E fill:#e8f5e9
    style F fill:#fce4ec
    style G fill:#c8e6c9
    style H fill:#ffcdd2
    style I fill:#ede7f6
```

---

## 📚 Learning Objectives

Este projeto reforça os seguintes conceitos:

### 1. **API com Fastify**
   - Criação de servidor HTTP com framework moderno
   - Definição de rotas `GET`
   - Estrutura inicial para APIs performáticas

### 2. **TypeScript no Backend**
   - Tipagem de parâmetros de rota (`DriverParams`)
   - Segurança em tempo de desenvolvimento
   - Melhor manutenção e legibilidade do código

### 3. **Manipulação de Dados em Memória**
   - Modelagem simples com array de objetos
   - Uso de `map` e `find`
   - Respostas diferentes por cenário de negócio

### 4. **Boas Práticas HTTP**
   - Retornos JSON padronizados
   - Status code adequado (`200` e `404`)
   - Mensagens de erro claras para cliente

### 5. **Ambiente de Desenvolvimento**
   - Execução com `tsx`
   - Auto-reload com `tsx watch`
   - Processo de build com `tsup`

---

## 🔮 Future Improvements

- 🧩 **Separar camadas** - Extrair rotas para controllers/services/repositories
- 🗂 **Persistência real** - Substituir dados em memória por banco de dados
- ✅ **Validação de dados** - Adicionar schemas (ex: Zod/Fastify schema)
- 🛡 **Tratamento global de erros** - Padronizar respostas de erro
- 🧪 **Testes automatizados** - Cobrir endpoints com testes unitários e integração
- 📖 **Documentação OpenAPI** - Gerar Swagger para os endpoints
- 🔐 **Autenticação** - Proteger rotas com JWT
- 🐳 **Docker** - Containerização para deploy

---

## 👨‍💻 Author

**Maycon DMS**

- 🔗 [GitHub](https://github.com/MayconDMS)
- 💼 [LinkedIn](https://linkedin.com/in/maycon-dms)

---

## 📄 License

This project is licensed under the **ISC License**.

---

<div align="center">

**Made with ❤️ during the DIO Node.js Course**

</div>
