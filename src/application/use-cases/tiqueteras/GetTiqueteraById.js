import Tiquetera from "../../../domain/models/tiqueteraModel.js";

export default class GetTiqueteraById {
  async execute(id) {
    return await Tiquetera.findById(id);
  }
}
