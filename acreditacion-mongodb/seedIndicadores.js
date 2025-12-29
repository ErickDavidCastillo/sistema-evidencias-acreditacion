const connectDB = require("./db");

const indicadores = [
  // Criterio 1: Organización
  { codigo: "1.1.1", nombre: "Planificación estratégica y operativa", criterio_id: "1", subcriterio_id: "1.1", tipo: "cualitativo", periodo_evaluacion: "últimos 2 períodos académicos", resultado: 0, evidencias: [] },
  { codigo: "1.1.2", nombre: "Relaciones interinstitucionales para el desarrollo", criterio_id: "1", subcriterio_id: "1.1", tipo: "cualitativo", periodo_evaluacion: "últimos 2 períodos académicos", resultado: 0, evidencias: [] },
  { codigo: "1.1.3", nombre: "Aseguramiento interno de la calidad", criterio_id: "1", subcriterio_id: "1.1", tipo: "cualitativo", periodo_evaluacion: "últimos 2 períodos académicos", resultado: 0, evidencias: [] },
  { codigo: "1.1.4", nombre: "Sistema informático de gestión", criterio_id: "1", subcriterio_id: "1.1", tipo: "cualitativo", periodo_evaluacion: "vigencia del SIG", resultado: 0, evidencias: [] },
  { codigo: "1.2.1", nombre: "Igualdad de oportunidades", criterio_id: "1", subcriterio_id: "1.2", tipo: "cualitativo", periodo_evaluacion: "últimos 2 períodos académicos", resultado: 0, evidencias: [] },
  { codigo: "1.2.2", nombre: "Ética y transparencia", criterio_id: "1", subcriterio_id: "1.2", tipo: "cualitativo", periodo_evaluacion: "últimos 2 períodos académicos", resultado: 0, evidencias: [] },
  { codigo: "1.2.3", nombre: "Bienestar psicológico", criterio_id: "1", subcriterio_id: "1.2", tipo: "cualitativo", periodo_evaluacion: "últimos 2 períodos académicos", resultado: 0, evidencias: [] },

  // Criterio 2: Infraestructura
  { codigo: "2.1.1", nombre: "Puestos de trabajo de los profesores", criterio_id: "2", subcriterio_id: "2.1", tipo: "cuantitativo", periodo_evaluacion: "visita in situ", resultado: 0, evidencias: [] },
  { codigo: "2.1.2", nombre: "Seguridad y salud ocupacional", criterio_id: "2", subcriterio_id: "2.1", tipo: "cuantitativo", periodo_evaluacion: "visita in situ", resultado: 0, evidencias: [] },
  { codigo: "2.1.3", nombre: "Accesibilidad física y esparcimiento", criterio_id: "2", subcriterio_id: "2.1", tipo: "cuantitativo", periodo_evaluacion: "visita in situ", resultado: 0, evidencias: [] },
  { codigo: "2.1.4", nombre: "Ancho de banda", criterio_id: "2", subcriterio_id: "2.1", tipo: "cuantitativo", periodo_evaluacion: "mediciones del período", resultado: 0, evidencias: [] },

  // Criterio 3: Profesores
  { codigo: "3.1.1", nombre: "Selección de profesores", criterio_id: "3", subcriterio_id: "3.1", tipo: "cualitativo", periodo_evaluacion: "últimos 2 períodos académicos", resultado: 0, evidencias: [] },
  { codigo: "3.1.2", nombre: "Formación de posgrado", criterio_id: "3", subcriterio_id: "3.1", tipo: "cuantitativo", periodo_evaluacion: "últimos 2 períodos académicos", resultado: 0, evidencias: [] },
  { codigo: "3.1.3", nombre: "Experiencia profesional práctica de profesores TC de contenidos profesionales", criterio_id: "3", subcriterio_id: "3.1", tipo: "cuantitativo", periodo_evaluacion: "últimos 2 períodos académicos", resultado: 0, evidencias: [] },
  { codigo: "3.1.4", nombre: "Ejercicio profesional práctico de profesores MT y TP de contenidos profesionales", criterio_id: "3", subcriterio_id: "3.1", tipo: "cuantitativo", periodo_evaluacion: "últimos 2 períodos académicos", resultado: 0, evidencias: [] },

  { codigo: "3.2.1", nombre: "Titularidad de profesores TC y MT", criterio_id: "3", subcriterio_id: "3.2", tipo: "cuantitativo", periodo_evaluacion: "últimos 2 períodos académicos", resultado: 0, evidencias: [] },
  { codigo: "3.2.2", nombre: "Carga horaria semanal de los profesores TC", criterio_id: "3", subcriterio_id: "3.2", tipo: "cuantitativo", periodo_evaluacion: "últimos 2 períodos académicos", resultado: 0, evidencias: [] },
  { codigo: "3.2.3", nombre: "Evaluación de los profesores", criterio_id: "3", subcriterio_id: "3.2", tipo: "cualitativo", periodo_evaluacion: "últimos 2 períodos académicos", resultado: 0, evidencias: [] },
  { codigo: "3.2.4", nombre: "Formación académica en curso y capacitación", criterio_id: "3", subcriterio_id: "3.2", tipo: "cualitativo", periodo_evaluacion: "últimos 2 períodos académicos", resultado: 0, evidencias: [] },

  { codigo: "3.3.1", nombre: "Remuneración promedio mensual TC", criterio_id: "3", subcriterio_id: "3.3", tipo: "cuantitativo", periodo_evaluacion: "últimos 2 períodos académicos", resultado: 0, evidencias: [] },
  { codigo: "3.3.2", nombre: "Remuneración promedio por hora TP", criterio_id: "3", subcriterio_id: "3.3", tipo: "cuantitativo", periodo_evaluacion: "últimos 2 períodos académicos", resultado: 0, evidencias: [] },

  // Criterio 4: Docencia (4.1 – 4.5)
  { codigo: "4.1.1", nombre: "Programas de estudio de las asignaturas", criterio_id: "4", subcriterio_id: "4.1", tipo: "cualitativo", periodo_evaluacion: "2 períodos", resultado: 0, evidencias: [] },
  { codigo: "4.1.2", nombre: "Afinidad formación–docencia", criterio_id: "4", subcriterio_id: "4.1", tipo: "cuantitativo", periodo_evaluacion: "2 períodos", resultado: 0, evidencias: [] },
  { codigo: "4.1.3", nombre: "Seguimiento, control y evaluación del proceso docente", criterio_id: "4", subcriterio_id: "4.1", tipo: "cualitativo", periodo_evaluacion: "2 períodos", resultado: 0, evidencias: [] },
  { codigo: "4.1.4", nombre: "Asignaturas con cobertura bibliográfica adecuada", criterio_id: "4", subcriterio_id: "4.1", tipo: "cuantitativo", periodo_evaluacion: "2 períodos", resultado: 0, evidencias: [] },
  { codigo: "4.1.5", nombre: "Publicaciones docentes", criterio_id: "4", subcriterio_id: "4.1", tipo: "cuantitativo", periodo_evaluacion: "hasta 6 períodos", resultado: 0, evidencias: [] },
  { codigo: "4.1.6", nombre: "Aulas", criterio_id: "4", subcriterio_id: "4.1", tipo: "cuantitativo", periodo_evaluacion: "visita in situ", resultado: 0, evidencias: [] },
  { codigo: "4.1.7", nombre: "Formación complementaria", criterio_id: "4", subcriterio_id: "4.1", tipo: "cualitativo", periodo_evaluacion: "2 períodos", resultado: 0, evidencias: [] },
  { codigo: "4.1.8", nombre: "Acompañamiento pedagógico a estudiantes", criterio_id: "4", subcriterio_id: "4.1", tipo: "cualitativo", periodo_evaluacion: "2 períodos", resultado: 0, evidencias: [] },
  { codigo: "4.1.9", nombre: "Relación con los graduados", criterio_id: "4", subcriterio_id: "4.1", tipo: "cualitativo", periodo_evaluacion: "2 períodos", resultado: 0, evidencias: [] },

  { codigo: "4.2.1", nombre: "Entorno virtual de aprendizaje", criterio_id: "4", subcriterio_id: "4.2", tipo: "cualitativo", periodo_evaluacion: "vigencia del EVA", resultado: 0, evidencias: [] },
  { codigo: "4.2.2", nombre: "Informatización en el aprendizaje", criterio_id: "4", subcriterio_id: "4.2", tipo: "cualitativo", periodo_evaluacion: "vigencia del SIG/EVA", resultado: 0, evidencias: [] },

  { codigo: "4.3.1", nombre: "Educación ambiental y desarrollo sostenible", criterio_id: "4", subcriterio_id: "4.3", tipo: "cualitativo", periodo_evaluacion: "2 períodos", resultado: 0, evidencias: [] },
  { codigo: "4.3.2", nombre: "Formación en valores y habilidades blandas", criterio_id: "4", subcriterio_id: "4.3", tipo: "cualitativo", periodo_evaluacion: "2 períodos", resultado: 0, evidencias: [] },

  { codigo: "4.4.1", nombre: "Formación práctica en el entorno académico", criterio_id: "4", subcriterio_id: "4.4", tipo: "cualitativo", periodo_evaluacion: "2 períodos", resultado: 0, evidencias: [] },
  { codigo: "4.4.2", nombre: "Formación práctica en el entorno laboral real", criterio_id: "4", subcriterio_id: "4.4", tipo: "cualitativo", periodo_evaluacion: "2 períodos", resultado: 0, evidencias: [] },

  { codigo: "4.5.1", nombre: "Funcionamiento de la biblioteca", criterio_id: "4", subcriterio_id: "4.5", tipo: "cualitativo", periodo_evaluacion: "visita in situ / 2 períodos", resultado: 0, evidencias: [] },
  { codigo: "4.5.2", nombre: "Acervo y relación de la biblioteca con asignaturas y carreras", criterio_id: "4", subcriterio_id: "4.5", tipo: "cuantitativo", periodo_evaluacion: "2 períodos", resultado: 0, evidencias: [] },

  // Criterio 5: Investigación + Desarrollo e Innovación
  { codigo: "5.1.1", nombre: "Investigación y desarrollo", criterio_id: "5", subcriterio_id: "5.1", tipo: "cualitativo", periodo_evaluacion: "2 períodos", resultado: 0, evidencias: [] },
  { codigo: "5.1.2", nombre: "Publicaciones y eventos científicos y técnicos", criterio_id: "5", subcriterio_id: "5.1", tipo: "cuantitativo", periodo_evaluacion: "hasta 6 períodos", resultado: 0, evidencias: [] },
  { codigo: "5.2.1", nombre: "Innovación y capacidad de absorción", criterio_id: "5", subcriterio_id: "5.2", tipo: "cualitativo", periodo_evaluacion: "2 períodos", resultado: 0, evidencias: [] },

  // Criterio 6: Vinculación con la sociedad
  { codigo: "6.1.1", nombre: "Planificación y ejecución de la vinculación con la sociedad", criterio_id: "6", subcriterio_id: "6.1", tipo: "cualitativo", periodo_evaluacion: "2 períodos", resultado: 0, evidencias: [] },
  { codigo: "6.2.1", nombre: "Presencia de la institución en la comunidad", criterio_id: "6", subcriterio_id: "6.2", tipo: "cualitativo", periodo_evaluacion: "2 períodos", resultado: 0, evidencias: [] }
];

async function seedIndicadores() {
  const db = await connectDB();
  await db.collection("indicadores").deleteMany({});
  await db.collection("indicadores").insertMany(indicadores);
  console.log("✅ Indicadores insertados (43)");
  process.exit();
}
seedIndicadores();
