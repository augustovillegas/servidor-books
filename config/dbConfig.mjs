import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const { MONGO_URI } = process.env;

if (!MONGO_URI) {
  throw new Error(
    "La variable de entorno MONGO_URI no está definida. Definila en el archivo .env"
  );
}

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Conectado a MongoDB");
  } catch (error) {
    console.error("Error al conectar a MongoDB:", error.message);
    process.exit(1);
  }
};

export default connectDB;
