const connectDB = require("./db");

async function seedInfraestructura() {
  const db = await connectDB();
  await db.collection("infraestructura").deleteMany({});
  await db.collection("infraestructura").insertMany([
    { tipo: "Aulas", cantidad: 25, estado: "Operativas", evidenciaVisita: true },
    { tipo: "Laboratorios", cantidad: 6, estado: "Operativos", evidenciaVisita: true },
    { tipo: "Biblioteca", acervo: 15000, evidenciaVisita: true },
    { tipo: "Puestos de trabajo profesores", cantidad: 80, evidenciaVisita: true },
    { tipo: "Conectividad", anchoBandaMbps: 500, evidenciaMedicion: true }
  ]);
  console.log("✅ Infraestructura insertada");
  process.exit();
}
seedInfraestructura();
