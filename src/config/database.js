// Importamos Mongoose para conectarnos a MongoDB
import mongoose from "mongoose";

// Función asíncrona para conectar a la base de datos
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,      // Nuevo parser de URL de MongoDB
      useUnifiedTopology: true    // Motor de monitoreo recomendado
    });

    console.log("✅ Conectado a MongoDB");
  } catch (error) {
    console.error("❌ Error de conexión:", error.message);
    process.exit(1); // Finaliza la ejecución si falla la conexión
  }
};

export default connectDB;
