const { MongoClient } = require("mongodb");

// Conexión local por defecto
const uri = "mongodb://localhost:27017";

// Ya no uses opciones como useUnifiedTopology
const client = new MongoClient(uri);

async function connectDB() {
  try {
    await client.connect();
    console.log("✅ Conectado a MongoDB");
    return client.db("acreditacion");
  } catch (error) {
    console.error("❌ Error de conexión:", error);
  }
}

module.exports = connectDB;
