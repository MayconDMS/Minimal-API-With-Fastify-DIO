<div align="center">

# 🏎️ Minimal API with Fastify

**A minimalist TypeScript REST API using Fastify to list Formula 1 teams and drivers**

[![Node.js](https://img.shields.io/badge/Node.js-v20+-339933?style=flat-square&logo=node.js)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4+-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Fastify](https://img.shields.io/badge/Fastify-v5+-000000?style=flat-square&logo=fastify)](https://fastify.dev/)
[![License](https://img.shields.io/badge/License-ISC-yellow?style=flat-square)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=flat-square)](#)

[Features](#-features) • [Tech Stack](#-technologies) • [Installation](#-installation) • [API Endpoints](#-api-endpoints) • [Architecture](#-architecture)

</div>

---

## 📖 Description

This project is a **minimalist REST API built with Node.js, TypeScript, and Fastify**, developed as a hands-on exercise during the DIO Node.js course.

The application exposes simple endpoints for Formula 1 data and focuses on backend fundamentals such as:

- ✅ **REST route creation** with Fastify
- ✅ **Typed JSON responses** with TypeScript
- ✅ **Route parameter usage** (`/drivers/:id`)
- ✅ **Basic error handling** (`404` when a resource is not found)
- ✅ **CORS setup** for client-side consumption

Data is currently stored in memory in a local server array to keep the project simple and learning-focused.

---

## 🚀 Features

| Feature | Description |
|---------|-------------|
| 🏁 **List Teams** | Returns all registered Formula 1 teams |
| 👨‍✈️ **List Drivers** | Returns only driver names |
| 🔎 **Get Driver by ID** | Fetches a driver/team by route identifier |
| ⚡ **Fastify Server** | Lightweight and fast HTTP server with logging enabled |
| 🔐 **Type-Safe** | TypeScript route parameter typing |

---

## 🛠 Technologies

### Backend
- **[Node.js](https://nodejs.org/)** - JavaScript runtime
- **[TypeScript](https://www.typescriptlang.org/)** - Typed superset of JavaScript
- **[Fastify](https://fastify.dev/)** - High-performance web framework

### Libraries & Tools
- **[@fastify/cors](https://github.com/fastify/fastify-cors)** - CORS plugin
- **[TSX](https://tsx.is/)** - TypeScript execution in development
- **[TSUP](https://tsup.egoist.dev/)** - TypeScript build/bundling tool

### Development Tools
- **[TypeScript Compiler](https://www.typescriptlang.org/docs/handbook/compiler-options.html)** - Static type checking and compilation settings

---

## 📂 Project Structure

```bash
src/
└── server.ts              # API entrypoint, routes, and in-memory data

.env                       # Environment variables (used in dev script)
.gitignore                 # Git ignored files
package.json               # Dependencies and npm scripts
tsconfig.json              # TypeScript configuration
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

1. `server.ts` initializes Fastify with logger and registers CORS.
2. `GET` routes receive requests and read from the local `teams` array.
3. `GET /drivers/:id` validates record existence and returns `404` when not found.
4. Responses are returned as JSON with appropriate HTTP status codes.

---

## ⚙️ Installation

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** or **yarn**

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

Create or update the `.env` file in the project root:

```env
PORT=3333
```

> Note: In the current code, the server port is hardcoded to `3333` inside `server.listen(...)`.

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

Server available at:

```text
http://localhost:3333
```

---

## 📡 API Endpoints

### 1. List All Teams

**Endpoint:** `GET /teams`

**Description:** Returns all teams with base and main driver information.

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

**Description:** Returns only driver names.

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

**Description:** Fetches a driver/team by `id`.

**Parameters:**
| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `id` | number | Team/driver identifier | `1` |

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

This project helps reinforce the following concepts:

### 1. **Fastify API Basics**
   - Creating an HTTP server with a modern framework
   - Defining `GET` routes
   - Building a lightweight API structure

### 2. **TypeScript in Backend**
   - Typing route params (`DriverParams`)
   - Safer development with static typing
   - Better readability and maintenance

### 3. **In-Memory Data Handling**
   - Simple modeling with object arrays
   - Using `map` and `find`
   - Returning different responses per business case

### 4. **HTTP Best Practices**
   - Standardized JSON responses
   - Proper status codes (`200` and `404`)
   - Clear error messages for clients

### 5. **Development Workflow**
   - Running with `tsx`
   - Auto-reload with `tsx watch`
   - Building with `tsup`

---

## 🔮 Future Improvements

- 🧩 **Layer separation** - Move routes into controllers/services/repositories
- 🗂 **Real persistence** - Replace in-memory data with a database
- ✅ **Data validation** - Add schemas (e.g., Zod/Fastify schema)
- 🛡 **Global error handling** - Standardize all error responses
- 🧪 **Automated tests** - Add unit and integration tests
- 📖 **OpenAPI docs** - Generate Swagger documentation
- 🔐 **Authentication** - Protect routes with JWT
- 🐳 **Docker** - Containerize for deployment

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
