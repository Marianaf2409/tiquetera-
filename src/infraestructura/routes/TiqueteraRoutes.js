import { Router } from "express";
import {
  createTiquetera,
  getTiqueteras,
  getTiqueteraById,
  updateTiquetera,
  deleteTiquetera,
} from "../controllers/TiqueteraController.js";

const router = Router();

// Endpoints REST
router.post("/", createTiquetera);      // Crear
router.get("/", getTiqueteras);         // Listar todas
router.get("/:id", getTiqueteraById);   // Buscar por ID
router.put("/:id", updateTiquetera);    // Actualizar (suma transacciones)
router.delete("/:id", deleteTiquetera); // Eliminar

export default router;
