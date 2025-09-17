import Tiquetera from "../../../domain/models/tiqueteraModel.js";

export default class CreateTiquetera {
  constructor(tiqueteraRepository) {
    this.tiqueteraRepository = tiqueteraRepository;
  }

  async execute(data) {
    const tiquetera = new Tiquetera(data);
    return await this.tiqueteraRepository.save(tiquetera);
  }
}
