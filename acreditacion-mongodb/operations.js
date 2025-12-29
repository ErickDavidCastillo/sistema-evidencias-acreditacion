const connectDB = require("./db");

// Administrador: registrar indicador
async function registrarIndicador(indicador) {
  const db = await connectDB();
  await db.collection("indicadores").insertOne(indicador);
  console.log("✅ Indicador registrado:", indicador.codigo);
  process.exit();
}

// Analista: registrar evidencia por indicador
async function registrarEvidencia(codigoIndicador, evidencia) {
  const db = await connectDB();
  await db.collection("indicadores").updateOne(
    { codigo: codigoIndicador },
    { $push: { evidencias: evidencia } }
  );
  console.log(`✅ Evidencia registrada en ${codigoIndicador}`);
  process.exit();
}

// Analista: actualizar resultado mensual
async function actualizarResultado(codigoIndicador, nuevoResultado) {
  const db = await connectDB();
  await db.collection("indicadores").updateOne(
    { codigo: codigoIndicador },
    { $set: { resultado: nuevoResultado, actualizadoEn: new Date() } }
  );
  console.log(`✅ Resultado actualizado en ${codigoIndicador}: ${nuevoResultado}`);
  process.exit();
}

// Autoridad: consultar cumplimiento por criterio
async function consultarCumplimientoPorCriterio(codigoCriterio) {
  const db = await connectDB();
  const res = await db.collection("indicadores").aggregate([
    { $match: { criterio_id: codigoCriterio } },
    { $group: { _id: "$criterio_id", promedioCumplimiento: { $avg: "$resultado" }, totalIndicadores: { $sum: 1 } } }
  ]).toArray();
  console.log("📊 Cumplimiento por criterio:", res);
  process.exit();
}

// Analista institucional: agregación para autoevaluación (por todos los criterios)
async function resumenAutoevaluacion() {
  const db = await connectDB();
  const res = await db.collection("indicadores").aggregate([
    { $group: {
      _id: "$criterio_id",
      promedioCumplimiento: { $avg: "$resultado" },
      indicadores: { $sum: 1 },
      evidenciasTotales: { $sum: { $size: "$evidencias" } }
    } }
  ]).toArray();
  console.log("📈 Resumen de autoevaluación:", res);
  process.exit();
}

// Ejemplos de uso: descomenta según necesites
// registrarIndicador({ codigo: "4.1.10", nombre: "Nuevo indicador de prueba", criterio_id: "4", subcriterio_id: "4.1", tipo: "cualitativo", periodo_evaluacion: "2 períodos", resultado: 0, evidencias: [] });
// registrarEvidencia("1.1.1", { titulo: "Plan Estratégico 2023", tipo: "documento", fuente: "SIG", fecha: new Date(), elemento_fundamental: "Esencial" });
// actualizarResultado("4.1.1", 85);
// consultarCumplimientoPorCriterio("4");
// resumenAutoevaluacion();
