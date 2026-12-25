import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, app: "Studio IA", version: "0.1.0" });
});

app.get("/api/capabilities", (_req, res) => {
  res.json({
    textToVideo: true,
    imageToVideo: true,
    providers: [],
    generationReady: Boolean(process.env.VIDEO_PROVIDER_API_KEY),
    message: process.env.VIDEO_PROVIDER_API_KEY
      ? "Provider key detected; provider adapter still needs configuration."
      : "Connect a video provider API key to enable real generation."
  });
});

app.post("/api/generations", (_req, res) => {
  if (!process.env.VIDEO_PROVIDER_API_KEY) {
    return res.status(503).json({
      error: "VIDEO_PROVIDER_NOT_CONFIGURED",
      message: "La génération réelle nécessite une clé API d'un fournisseur vidéo. Aucune vidéo fictive ne sera affichée comme générée."
    });
  }
  return res.status(501).json({
    error: "PROVIDER_ADAPTER_PENDING",
    message: "La clé est présente, mais l'adaptateur du fournisseur doit encore être configuré."
  });
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Studio IA listening on port ${PORT}`);
});
