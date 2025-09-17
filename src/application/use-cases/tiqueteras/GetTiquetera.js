import Tiquetera from "../../../domain/models/tiqueteraModel.js";

export default class GetTiqueteras {
  async execute() {
    return await Tiquetera.find();
  }
}
