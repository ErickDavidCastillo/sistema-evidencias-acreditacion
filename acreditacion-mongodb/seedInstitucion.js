const connectDB = require("./db");

async function seedInstitucion() {
  const db = await connectDB();

  await db.collection("instituciones").insertOne({
    codigo: "ISTT-001",
    nombre: "Instituto Superior Tecnológico Ejemplo",
    tipo: "ISTT",
    entidadEvaluadora: "CACES",
    marcoLegal: "LOES (reforma 2018)",
    sitioWeb: "https://instituto-ejemplo.edu.ec",
    periodoVigenteModelo: "2024",
    contacto: { responsable: "Dirección de Aseguramiento de la Calidad", email: "calidad@instituto-ejemplo.edu.ec" }
  });

  console.log("✅ Institución insertada");
  process.exit();
}
seedInstitucion();
