const connectDB = require("./db");

async function seedProyectos() {
  const db = await connectDB();
  await db.collection("proyectos").deleteMany({});
  await db.collection("proyectos").insertMany([
    { tipo: "Investigación", titulo: "Proyecto I+D Energía Solar", periodo: "PE-2024", publicaciones: 3, indicador_rel: "5.1.1" },
    { tipo: "Publicaciones", titulo: "Artículo en revista Q2", periodo: "PE-2024", evento: "Congreso TEC 2024", indicador_rel: "5.1.2" },
    { tipo: "Vinculación", titulo: "Programa de alfabetización digital comunitaria", periodo: "PE-2023", impacto: "200 beneficiarios", indicador_rel: "6.1.1" }
  ]);
  console.log("✅ Proyectos insertados");
  process.exit();
}
seedProyectos();
