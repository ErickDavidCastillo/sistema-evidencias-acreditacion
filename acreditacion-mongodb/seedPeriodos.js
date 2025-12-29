const connectDB = require("./db");

async function seedPeriodos() {
  const db = await connectDB();
  await db.collection("periodos_evaluacion").deleteMany({});
  await db.collection("periodos_evaluacion").insertMany([
    { codigo: "PE-2023", inicio: "2023-01-01", fin: "2023-12-31", vigenteModelo: "2024", descripcion: "Período académico ordinario 2023" },
    { codigo: "PE-2024", inicio: "2024-01-01", fin: "2024-12-31", vigenteModelo: "2024", descripcion: "Período académico ordinario 2024" }
  ]);
  console.log("✅ Períodos insertados");
  process.exit();
}
seedPeriodos();
