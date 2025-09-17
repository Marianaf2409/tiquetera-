export default class UpdateTiquetera {
  constructor(tiqueteraRepository) {
    this.tiqueteraRepository = tiqueteraRepository;
  }

  async execute(id, data) {
    // Buscar la tiquetera por ID
    const tiquetera = await this.tiqueteraRepository.findById(id);
    if (!tiquetera) throw new Error("Tiquetera no encontrada");

    // Cada vez que se actualiza, incrementar totalTransacciones
    data.totalTransacciones = (tiquetera.totalTransacciones || 0) + 1;

    // Guardar actualización en la BD
    return await this.tiqueteraRepository.update(id, data);
  }
}
