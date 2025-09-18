import TiqueteraModel from "../../domain/models/tiqueteraModel.js";

export default class TiqueteraRepository {
  async save(tiqueteraEntidad) {
    const tiqueteraDoc = new TiqueteraModel({
      nroTiquetera: tiqueteraEntidad.nroTiquetera,
      cliente: tiqueteraEntidad.cliente,
      saldo: tiqueteraEntidad.saldo,
      totalTransacciones: tiqueteraEntidad.totalTransacciones,
      observaciones: tiqueteraEntidad.observaciones
    });
    return await tiqueteraDoc.save();
  }

  async findAll() {
    return await TiqueteraModel.find();
  }

  async findById(id) {
    return await TiqueteraModel.findById(id);
  }

  async update(id, data) {
    console.log("DATA EN EL REPO:", data); // debug
    return await TiqueteraModel.findByIdAndUpdate(id, { $set: data }, { new: true });
  }

  async delete(id) {
    return await TiqueteraModel.findByIdAndDelete(id);
  }
}
