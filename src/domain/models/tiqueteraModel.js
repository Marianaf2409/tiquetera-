import mongoose from "mongoose";

const TiqueteraSchema = new mongoose.Schema({
  nroTiquetera: { type: Number, required: true },
  cliente: { type: String, required: true },
  saldo: { type: Number, required: true },
  totalTransacciones: { type: Number, required: true },
  observaciones: { type: String, default: "" }
});

const TiqueteraModel = mongoose.model("Tiquetera", TiqueteraSchema);
export default TiqueteraModel;
