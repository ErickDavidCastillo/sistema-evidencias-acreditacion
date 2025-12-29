const connectDB = require("./db");

async function seedProfesores() {
  const db = await connectDB();
  await db.collection("profesores").deleteMany({});
  await db.collection("profesores").insertMany([
    { nombre: "Profesor A", grado: "Maestría", tipo: "TC", experienciaProfesional: true, cargaSemanalHoras: 40, evaluado: true },
    { nombre: "Profesor B", grado: "Doctorado", tipo: "MT", experienciaProfesional: true, cargaSemanalHoras: 20, evaluado: true },
    { nombre: "Profesor C", grado: "Licenciatura", tipo: "TP", experienciaProfesional: true, cargaSemanalHoras: 12, evaluado: false }
  ]);
  console.log("✅ Profesores insertados");
  process.exit();
}
seedProfesores();
