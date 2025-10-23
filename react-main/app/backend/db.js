const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://root:example@mongo:27017/mydatabase?authSource=admin");
    console.log("✅ Conectado a MongoDB correctamente");
  } catch (error) {
    console.error("❌ Error de conexión:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
