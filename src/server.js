const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3333;
const DATA_DIR = path.join(__dirname, "..", "data");

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Nexxus Fake API",
      version: "1.0.0",
      description: "Documentação da Fake API para testes do projeto Nexxus"
    },
    servers: [{ url: `http://localhost:${PORT}` }],
    paths: {
      "/": {
        get: {
          summary: "Informações iniciais da API",
          responses: {
            200: { description: "Sucesso" }
          }
        }
      },
      "/health": {
        get: {
          summary: "Health check da API",
          responses: {
            200: { description: "Sucesso" }
          }
        }
      },
      "/api": {
        get: {
          summary: "Lista os recursos disponíveis",
          responses: {
            200: { description: "Sucesso" }
          }
        }
      },
      "/api/{resource}": {
        get: {
          summary: "Retorna coleção de um recurso",
          parameters: [
            {
              name: "resource",
              in: "path",
              required: true,
              schema: { type: "string" }
            }
          ],
          responses: {
            200: { description: "Sucesso" },
            404: { description: "Recurso não encontrado" }
          }
        }
      },
      "/api/{resource}/{id}": {
        get: {
          summary: "Retorna item por ID",
          parameters: [
            {
              name: "resource",
              in: "path",
              required: true,
              schema: { type: "string" }
            },
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" }
            }
          ],
          responses: {
            200: { description: "Sucesso" },
            404: { description: "Item ou recurso não encontrado" }
          }
        }
      }
    }
  },
  apis: []
});

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

function readJsonFile(fileName) {
  const filePath = path.join(DATA_DIR, fileName);
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw);
}

function listResources() {
  return fs
    .readdirSync(DATA_DIR)
    .filter((file) => file.endsWith(".json"))
    .map((file) => file.replace(".json", ""));
}

app.get("/", (req, res) => {
  const resources = listResources();

  res.json({
    message: "Nexxus Fake API online 🚀",
    docs: {
      swagger: "/docs",
      listResources: "/api",
      getCollection: "/api/:resource",
      getById: "/api/:resource/:id",
      health: "/health"
    },
    availableResources: resources
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

app.get("/api", (req, res) => {
  const resources = listResources();
  res.json({ resources });
});

app.get("/api/:resource", (req, res) => {
  const { resource } = req.params;
  const fileName = `${resource}.json`;

  try {
    const data = readJsonFile(fileName);
    res.json(data);
  } catch (error) {
    res.status(404).json({
      message: `Recurso '${resource}' não encontrado`,
      tip: "Consulte GET /api para listar os recursos disponíveis"
    });
  }
});

app.get("/api/:resource/:id", (req, res) => {
  const { resource, id } = req.params;
  const fileName = `${resource}.json`;

  try {
    const data = readJsonFile(fileName);

    if (!Array.isArray(data)) {
      return res.status(400).json({
        message: `O recurso '${resource}' não é uma coleção pesquisável por ID`
      });
    }

    const numericId = Number(id);
    const item = data.find((entry) => {
      if (typeof entry.id === "number") {
        return entry.id === numericId;
      }

      return String(entry.id) === id;
    });

    if (!item) {
      return res.status(404).json({
        message: `Item com id '${id}' não encontrado em '${resource}'`
      });
    }

    return res.json(item);
  } catch (error) {
    return res.status(404).json({
      message: `Recurso '${resource}' não encontrado`,
      tip: "Consulte GET /api para listar os recursos disponíveis"
    });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Fake API rodando em http://localhost:${PORT}`);
});