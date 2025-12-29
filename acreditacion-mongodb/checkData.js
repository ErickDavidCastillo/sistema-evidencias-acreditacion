const connectDB = require("./db");

async function checkData() {
  const db = await connectDB();

  // Conteos globales
  const criterios = await db.collection("criterios").countDocuments();
  const subcriterios = await db.collection("subcriterios").countDocuments();
  const indicadores = await db.collection("indicadores").countDocuments();
  const usuarios = await db.collection("usuarios").countDocuments();
  const periodos = await db.collection("periodos_evaluacion").countDocuments();
  const profesores = await db.collection("profesores").countDocuments();
  const infraestructura = await db.collection("infraestructura").countDocuments();
  const proyectos = await db.collection("proyectos").countDocuments();

  // Conteo total de evidencias
  const evidenciasPorIndicador = await db.collection("indicadores").aggregate([
    { $project: { totalEvidencias: { $size: { $ifNull: ["$evidencias", []] } } } },
    { $group: { _id: null, totalEvidencias: { $sum: "$totalEvidencias" } } }
  ]).toArray();

  const totalEvidencias = evidenciasPorIndicador.length > 0 ? evidenciasPorIndicador[0].totalEvidencias : 0;

  console.log("📊 Verificación global de la base de datos:");
  console.log(`- Criterios: ${criterios} (esperado: 6)`);
  console.log(`- Subcriterios: ${subcriterios} (esperado: 15)`);
  console.log(`- Indicadores: ${indicadores} (esperado: 43)`);
  console.log(`- Evidencias: ${totalEvidencias} (esperado: 5–20 por indicador)`);
  console.log(`- Usuarios: ${usuarios} (esperado: 20)`);
  console.log(`- Períodos de evaluación: ${periodos} (esperado: 2–3)`);
  console.log(`- Profesores: ${profesores}`);
  console.log(`- Infraestructura: ${infraestructura}`);
  console.log(`- Proyectos: ${proyectos}`);

  // 📌 Detalle por criterio
  console.log("\n📊 Detalle por criterio:");
  const detallePorCriterio = await db.collection("indicadores").aggregate([
    {
      $group: {
        _id: "$criterio_id",
        totalIndicadores: { $sum: 1 },
        totalEvidencias: { $sum: { $size: { $ifNull: ["$evidencias", []] } } }
      }
    },
    { $sort: { _id: 1 } }
  ]).toArray();

  detallePorCriterio.forEach(c => {
    console.log(`- Criterio ${c._id}: ${c.totalIndicadores} indicadores, ${c.totalEvidencias} evidencias`);
  });

  process.exit();
}

checkData();
