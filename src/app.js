import express from "express";
import tiqueteraRoutes from "./infraestructura/routes/TiqueteraRoutes.js";

const app = express();

app.use(express.json());

// Usamos las rutas de tiquetera
app.use("/api/tiqueteras", tiqueteraRoutes);

export default app;
