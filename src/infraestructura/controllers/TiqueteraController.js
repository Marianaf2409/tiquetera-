import TiqueteraRepositoryMongo from "../repositories/TiqueteraRepositoryMongo.js";

// Importamos los casos de uso
import CreateTiquetera from "../../application/use-cases/tiqueteras/CreateTiquetera.js";
import GetTiquetera from "../../application/use-cases/tiqueteras/GetTiquetera.js";
import GetTiqueteraById from "../../application/use-cases/tiqueteras/GetTiqueteraById.js";
import UpdateTiquetera from "../../application/use-cases/tiqueteras/UpdateTiquetera.js";
import DeleteTiquetera from "../../application/use-cases/tiqueteras/DeleteTiquetera.js";

const repo = new TiqueteraRepositoryMongo();

// Crear una tiquetera
export const createTiquetera = async (req, res) => {
  try {
    const useCase = new CreateTiquetera(repo);
    const result = await useCase.execute(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Listar todas
export const getTiqueteras = async (req, res) => {
  try {
    const useCase = new GetTiquetera(repo);
    const result = await useCase.execute();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener por ID
export const getTiqueteraById = async (req, res) => {
  try {
    const useCase = new GetTiqueteraById(repo);
    const result = await useCase.execute(req.params.id);
    if (!result) return res.status(404).json({ message: "No encontrada" });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Actualizar por ID (incrementa totalTransacciones)
export const updateTiquetera = async (req, res) => {
  try {
    const useCase = new UpdateTiquetera(repo);
    const result = await useCase.execute(req.params.id, req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar por ID
export const deleteTiquetera = async (req, res) => {
  try {
    const useCase = new DeleteTiquetera(repo);
    const result = await useCase.execute(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
