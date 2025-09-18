export default class UpdateTiquetera {
  constructor(tiqueteraRepository) {
    this.tiqueteraRepository = tiqueteraRepository;
  }

  async execute(id, data) {
    console.log("DATA QUE LLEGA AL USECASE:", data); // debug

    // Buscar la tiquetera por ID
    const tiquetera = await this.tiqueteraRepository.findById(id);
    if (!tiquetera) throw new Error("Tiquetera no encontrada");

    // Mantener todos los datos y forzar incremento de transacciones
    const updateData = {
      ...data,
      totalTransacciones: (tiquetera.totalTransacciones || 0) + 1
    };

    console.log("DATA ANTES DE UPDATE:", updateData); // debug
    return await this.tiqueteraRepository.update(id, updateData);
  }
}
