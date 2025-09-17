import mongoose from 'mongoose';

const TiqueteraSchema = new mongoose.Schema({
  nroTiquetera: Number,
  cliente: String,
  saldo: Number,
  totalTransacciones: Number
});

const TiqueteraModel = mongoose.model('Tiquetera', TiqueteraSchema);
export default TiqueteraModel;

