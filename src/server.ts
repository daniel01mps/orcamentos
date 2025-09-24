import express from "express";
import cors from "cors";
import { ENV } from "./env.js";
import settingsRouter from "./routes/settings.js";
import clientsRouter from "./routes/clients.js";
import itemsRouter from "./routes/items.js";
import quotesRouter from "./routes/quotes.js";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.static(path.join(process.cwd(), "public")));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use("/templates", express.static(path.join(__dirname, "templates")));

app.use("/settings", settingsRouter);
app.use("/clients", clientsRouter);
app.use("/items", itemsRouter);
app.use("/quotes", quotesRouter);

app.get("/health", (_req, res) => res.json({ ok: true }));
app.get("/", (_req, res) => {
  res.send("API de Orçamentos rodando! Use /health, /settings, /clients, /items, /quotes");
});

app.listen(ENV.PORT, () => {
  console.log(`API rodando em http://localhost:${ENV.PORT}`);
});