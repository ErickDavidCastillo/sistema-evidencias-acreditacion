const connectDB = require("./db");

async function seedEvidencias() {
  const db = await connectDB();

  const evidenciasPorIndicador = {
    // Aquí irán los bloques por criterio
    // Criterio 4.1: Formación académica
"4.1.1": [
  { titulo: "Programas de estudio 2023", tipo: "documento", fuente: "Archivo institucional", fecha: new Date("2023-09-01"), elemento_fundamental: "Esencial" },
  { titulo: "Informe de revisión curricular", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-20"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité curricular", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-10"), elemento_fundamental: "Complementario" },
  { titulo: "Encuesta de satisfacción estudiantil", tipo: "registro", fuente: "SIIES", fecha: new Date("2024-03-01"), elemento_fundamental: "Complementario" },
  { titulo: "Publicación docente relacionada", tipo: "documento", fuente: "Repositorio institucional", fecha: new Date("2024-04-15"), elemento_fundamental: "Complementario" }
],
"4.1.2": [
  { titulo: "Matriz de afinidad formación–docencia", tipo: "registro", fuente: "SIG", fecha: new Date("2024-01-05"), elemento_fundamental: "Esencial" },
  { titulo: "Informe de correspondencia títulos–asignaturas", tipo: "informe", fuente: "SIG", fecha: new Date("2024-02-01"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité académico", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-20"), elemento_fundamental: "Complementario" },
  { titulo: "Reporte comparativo por carrera", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-10"), elemento_fundamental: "Complementario" },
  { titulo: "Encuesta de percepción estudiantil", tipo: "registro", fuente: "SIIES", fecha: new Date("2024-03-25"), elemento_fundamental: "Complementario" }
],
"4.1.3": [
  { titulo: "Manual de seguimiento docente", tipo: "documento", fuente: "Archivo institucional", fecha: new Date("2023-11-01"), elemento_fundamental: "Esencial" },
  { titulo: "Informe de control académico", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-15"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité de evaluación", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-05"), elemento_fundamental: "Complementario" },
  { titulo: "Registro de observaciones docentes", tipo: "registro", fuente: "SIIES", fecha: new Date("2024-02-25"), elemento_fundamental: "Complementario" },
  { titulo: "Reporte de cumplimiento académico", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-15"), elemento_fundamental: "Complementario" }
],
"4.1.4": [
  { titulo: "Listado de asignaturas con bibliografía", tipo: "registro", fuente: "SIG", fecha: new Date("2024-01-10"), elemento_fundamental: "Esencial" },
  { titulo: "Informe de cobertura bibliográfica", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-25"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité de biblioteca", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-15"), elemento_fundamental: "Complementario" },
  { titulo: "Encuesta de estudiantes sobre bibliografía", tipo: "registro", fuente: "SIIES", fecha: new Date("2024-03-01"), elemento_fundamental: "Complementario" },
  { titulo: "Reporte de actualización de acervo", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-20"), elemento_fundamental: "Complementario" }
],
"4.1.5": [
  { titulo: "Listado de publicaciones docentes", tipo: "registro", fuente: "Repositorio institucional", fecha: new Date("2023-12-01"), elemento_fundamental: "Esencial" },
  { titulo: "Informe de publicaciones indexadas", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-20"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité de investigación", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-10"), elemento_fundamental: "Complementario" },
  { titulo: "Reporte comparativo de publicaciones por carrera", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-01"), elemento_fundamental: "Complementario" },
  { titulo: "Certificados de participación en congresos", tipo: "documento", fuente: "Archivo institucional", fecha: new Date("2024-03-15"), elemento_fundamental: "Complementario" }
],
"4.1.6": [
  { titulo: "Inventario de aulas", tipo: "registro", fuente: "SIG", fecha: new Date("2024-01-05"), elemento_fundamental: "Esencial" },
  { titulo: "Fotografías de aulas", tipo: "imagen", fuente: "Visita in situ", fecha: new Date("2024-01-20"), elemento_fundamental: "Complementario" },
  { titulo: "Informe de condiciones de aulas", tipo: "informe", fuente: "SIG", fecha: new Date("2024-02-01"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité de infraestructura", tipo: "acta", fuente: "Archivo institucional", fecha: new Date("2024-02-15"), elemento_fundamental: "Complementario" },
  { titulo: "Reporte de mantenimiento de aulas", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-01"), elemento_fundamental: "Complementario" }
],
"4.1.7": [
  { titulo: "Plan de formación complementaria", tipo: "documento", fuente: "Archivo institucional", fecha: new Date("2023-12-01"), elemento_fundamental: "Esencial" },
  { titulo: "Informe de cursos complementarios", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-15"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité académico sobre formación complementaria", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-01"), elemento_fundamental: "Complementario" },
  { titulo: "Registro de estudiantes en cursos", tipo: "registro", fuente: "SIIES", fecha: new Date("2024-02-20"), elemento_fundamental: "Complementario" },
  { titulo: "Reporte de impacto de formación complementaria", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-10"), elemento_fundamental: "Complementario" }
],
"4.1.8": [
  { titulo: "Plan de acompañamiento pedagógico", tipo: "documento", fuente: "Archivo institucional", fecha: new Date("2023-11-15"), elemento_fundamental: "Esencial" },
  { titulo: "Informe de tutorías académicas", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-20"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité de tutorías", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-05"), elemento_fundamental: "Complementario" },
  { titulo: "Registro de tutorías realizadas", tipo: "registro", fuente: "SIIES", fecha: new Date("2024-02-25"), elemento_fundamental: "Complementario" },
  { titulo: "Reporte de impacto de tutorías", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-15"), elemento_fundamental: "Complementario" }
],
"4.1.9": [ 
  { titulo: "Encuesta a graduados 2023", tipo: "registro", fuente: "SIIES", fecha: new Date("2023-12-01"), elemento_fundamental: "Esencial" }, 
  { titulo: "Informe de relación con graduados 2024", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-25"), elemento_fundamental: "Esencial" }, 
  { titulo: "Acta de comité de graduados", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-12"), elemento_fundamental: "Complementario" }, 
  { titulo: "Base de datos de seguimiento a graduados", tipo: "registro", fuente: "SIG", fecha: new Date("2024-02-28"), elemento_fundamental: "Complementario" }, 
  { titulo: "Reporte de inserción laboral de graduados", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-18"), elemento_fundamental: "Complementario" } 
],
// Criterio 4.2: Informatización del proceso de enseñanza
"4.2.1": [
  { titulo: "Manual del entorno virtual de aprendizaje (EVA)", tipo: "documento", fuente: "Archivo institucional", fecha: new Date("2023-11-10"), elemento_fundamental: "Esencial" },
  { titulo: "Informe de uso del EVA 2023", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-15"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité académico sobre EVA", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-05"), elemento_fundamental: "Complementario" },
  { titulo: "Encuesta de satisfacción estudiantil sobre EVA", tipo: "registro", fuente: "SIIES", fecha: new Date("2024-02-25"), elemento_fundamental: "Complementario" },
  { titulo: "Reporte de mejoras implementadas en EVA", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-10"), elemento_fundamental: "Complementario" }
],
"4.2.2": [
  { titulo: "Plan de informatización del aprendizaje", tipo: "documento", fuente: "Archivo institucional", fecha: new Date("2023-12-01"), elemento_fundamental: "Esencial" },
  { titulo: "Informe de implementación de TIC en docencia", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-20"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité de innovación educativa", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-15"), elemento_fundamental: "Complementario" },
  { titulo: "Registro de uso de plataformas digitales", tipo: "registro", fuente: "SIIES", fecha: new Date("2024-03-01"), elemento_fundamental: "Complementario" },
  { titulo: "Reporte de impacto de TIC en aprendizaje", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-20"), elemento_fundamental: "Complementario" }
],
// Criterio 4.3: Formación ciudadana
"4.3.1": [
  { titulo: "Plan de educación ambiental", tipo: "documento", fuente: "Archivo institucional", fecha: new Date("2023-11-01"), elemento_fundamental: "Esencial" },
  { titulo: "Informe de actividades sostenibles", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-15"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité ambiental", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-05"), elemento_fundamental: "Complementario" },
  { titulo: "Encuesta de estudiantes sobre sostenibilidad", tipo: "registro", fuente: "SIIES", fecha: new Date("2024-02-25"), elemento_fundamental: "Complementario" },
  { titulo: "Reporte de impacto ambiental institucional", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-10"), elemento_fundamental: "Complementario" }
],
"4.3.2": [
  { titulo: "Plan de formación en valores", tipo: "documento", fuente: "Archivo institucional", fecha: new Date("2023-12-01"), elemento_fundamental: "Esencial" },
  { titulo: "Informe de talleres de habilidades blandas", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-20"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité de formación ciudadana", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-10"), elemento_fundamental: "Complementario" },
  { titulo: "Registro de participación estudiantil", tipo: "registro", fuente: "SIIES", fecha: new Date("2024-02-28"), elemento_fundamental: "Complementario" },
  { titulo: "Reporte de impacto social", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-15"), elemento_fundamental: "Complementario" }
],

// Criterio 4.4: Formación práctica
"4.4.1": [
  { titulo: "Plan de prácticas académicas", tipo: "documento", fuente: "Archivo institucional", fecha: new Date("2023-10-01"), elemento_fundamental: "Esencial" },
  { titulo: "Informe de prácticas en laboratorios", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-10"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité de prácticas", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-01"), elemento_fundamental: "Complementario" },
  { titulo: "Registro de estudiantes en prácticas", tipo: "registro", fuente: "SIIES", fecha: new Date("2024-02-20"), elemento_fundamental: "Complementario" },
  { titulo: "Reporte de impacto académico de prácticas", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-05"), elemento_fundamental: "Complementario" }
],
"4.4.2": [
  { titulo: "Convenios de prácticas laborales", tipo: "documento", fuente: "Archivo institucional", fecha: new Date("2023-11-15"), elemento_fundamental: "Esencial" },
  { titulo: "Informe de prácticas en empresas", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-25"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité de vinculación laboral", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-15"), elemento_fundamental: "Complementario" },
  { titulo: "Registro de estudiantes en prácticas laborales", tipo: "registro", fuente: "SIIES", fecha: new Date("2024-03-01"), elemento_fundamental: "Complementario" },
  { titulo: "Reporte de impacto laboral", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-20"), elemento_fundamental: "Complementario" }
],

// Criterio 4.5: Biblioteca
"4.5.1": [
  { titulo: "Informe de funcionamiento de biblioteca", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-10"), elemento_fundamental: "Esencial" },
  { titulo: "Inventario de acervo bibliográfico", tipo: "registro", fuente: "SIG", fecha: new Date("2024-01-25"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité de biblioteca", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-10"), elemento_fundamental: "Complementario" },
  { titulo: "Encuesta de estudiantes sobre biblioteca", tipo: "registro", fuente: "SIIES", fecha: new Date("2024-02-28"), elemento_fundamental: "Complementario" },
  { titulo: "Reporte de mantenimiento de biblioteca", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-15"), elemento_fundamental: "Complementario" }
],
"4.5.2": [
  { titulo: "Listado de asignaturas con cobertura bibliográfica", tipo: "registro", fuente: "SIG", fecha: new Date("2024-01-05"), elemento_fundamental: "Esencial" },
  { titulo: "Informe de relación acervo–carreras", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-20"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité de biblioteca", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-05"), elemento_fundamental: "Complementario" },
  { titulo: "Encuesta de estudiantes sobre acervo", tipo: "registro", fuente: "SIIES", fecha: new Date("2024-02-25"), elemento_fundamental: "Complementario" },
  { titulo: "Reporte de actualización de acervo", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-10"), elemento_fundamental: "Complementario" }
],
// Criterio 5: Investigación + Desarrollo e Innovación
"5.1.1": [
  { titulo: "Plan de proyectos de investigación 2023", tipo: "documento", fuente: "Archivo institucional", fecha: new Date("2023-09-01"), elemento_fundamental: "Esencial" },
  { titulo: "Informe de avances de investigación", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-15"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité de investigación", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-10"), elemento_fundamental: "Complementario" },
  { titulo: "Registro de proyectos activos", tipo: "registro", fuente: "SIIES", fecha: new Date("2024-02-25"), elemento_fundamental: "Complementario" },
  { titulo: "Reporte de impacto académico de proyectos", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-10"), elemento_fundamental: "Complementario" }
],
"5.1.2": [
  { titulo: "Listado de publicaciones científicas docentes", tipo: "registro", fuente: "Repositorio institucional", fecha: new Date("2023-12-01"), elemento_fundamental: "Esencial" },
  { titulo: "Informe de participación en congresos", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-20"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité de investigación sobre publicaciones", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-05"), elemento_fundamental: "Complementario" },
  { titulo: "Certificados de participación en eventos científicos", tipo: "documento", fuente: "Archivo institucional", fecha: new Date("2024-02-28"), elemento_fundamental: "Complementario" },
  { titulo: "Reporte comparativo de publicaciones por carrera", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-15"), elemento_fundamental: "Complementario" }
],
"5.2.1": [
  { titulo: "Plan de innovación institucional", tipo: "documento", fuente: "Archivo institucional", fecha: new Date("2023-11-01"), elemento_fundamental: "Esencial" },
  { titulo: "Informe de proyectos de innovación", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-25"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité de innovación", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-15"), elemento_fundamental: "Complementario" },
  { titulo: "Registro de patentes o prototipos", tipo: "registro", fuente: "SIIES", fecha: new Date("2024-03-01"), elemento_fundamental: "Complementario" },
  { titulo: "Reporte de impacto de innovación", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-20"), elemento_fundamental: "Complementario" }
],
// Criterio 6: Vinculación con la Sociedad
"6.1.1": [
  { titulo: "Plan de vinculación 2023", tipo: "documento", fuente: "Archivo institucional", fecha: new Date("2023-08-01"), elemento_fundamental: "Esencial" },
  { titulo: "Informe de ejecución de proyectos comunitarios", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-15"), elemento_fundamental: "Esencial" },
  { titulo: "Listado de beneficiarios de proyectos", tipo: "registro", fuente: "SIIES", fecha: new Date("2024-02-01"), elemento_fundamental: "Complementario" },
  { titulo: "Material audiovisual de actividades comunitarias", tipo: "video", fuente: "Archivo institucional", fecha: new Date("2024-03-01"), elemento_fundamental: "Complementario" },
  { titulo: "Acta de reunión comunitaria", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-04-01"), elemento_fundamental: "Complementario" }
],
"6.2.1": [
  { titulo: "Convenios de cooperación con comunidades", tipo: "documento", fuente: "Archivo institucional", fecha: new Date("2023-09-15"), elemento_fundamental: "Esencial" },
  { titulo: "Informe de proyectos de vinculación", tipo: "informe", fuente: "SIG", fecha: new Date("2024-01-30"), elemento_fundamental: "Esencial" },
  { titulo: "Acta de comité de vinculación", tipo: "acta", fuente: "Visita in situ", fecha: new Date("2024-02-20"), elemento_fundamental: "Complementario" },
  { titulo: "Registro de participación estudiantil en proyectos", tipo: "registro", fuente: "SIIES", fecha: new Date("2024-03-05"), elemento_fundamental: "Complementario" },
  { titulo: "Reporte de impacto social de proyectos", tipo: "reporte", fuente: "SIG", fecha: new Date("2024-03-25"), elemento_fundamental: "Complementario" }
]

  };

  for (const [codigoIndicador, evidencias] of Object.entries(evidenciasPorIndicador)) {
    await db.collection("indicadores").updateOne(
      { codigo: codigoIndicador },
      { $set: { evidencias: evidencias } }
    );
    console.log(`✅ Evidencias insertadas en indicador ${codigoIndicador}`);
  }

  process.exit();
}

seedEvidencias();
