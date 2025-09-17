import Tiquetera from "../../../domain/models/tiqueteraModel.js";

export default class DeleteTiquetera {
  async execute(id) {
    const tiquetera = await Tiquetera.findById(id);
    if (!tiquetera) {
      throw new Error("Tiquetera no encontrada");
    }

    // Antes de borrar, incrementamos las transacciones
    tiquetera.totalTransacciones = (tiquetera.totalTransacciones || 0) + 1;
    await tiquetera.save();

    return await Tiquetera.findByIdAndDelete(id);
  }
}
