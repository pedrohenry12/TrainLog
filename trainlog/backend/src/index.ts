import express from "express";
import cors from "cors";
import healthRoutes from "./routes/health.route.js"

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas
app.use("/api/health", healthRoutes)


// Inicialização do servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});