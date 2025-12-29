const connectDB = require("./db");

async function seedSubcriterios() {
  const db = await connectDB();
  await db.collection("subcriterios").deleteMany({});
  await db.collection("subcriterios").insertMany([
    // Criterio 1: Organización
    { codigo: "1.1", nombre: "Planificación y desarrollo", criterio_id: "1" },
    { codigo: "1.2", nombre: "Gestión social", criterio_id: "1" },
    // Criterio 2: Infraestructura
    { codigo: "2.1", nombre: "Infraestructura básica", criterio_id: "2" },
    // Criterio 3: Profesores
    { codigo: "3.1", nombre: "Selección y formación previa", criterio_id: "3" },
    { codigo: "3.2", nombre: "Organización y desarrollo", criterio_id: "3" },
    { codigo: "3.3", nombre: "Remuneraciones", criterio_id: "3" },
    // Criterio 4: Docencia
    { codigo: "4.1", nombre: "Formación académica", criterio_id: "4" },
    { codigo: "4.2", nombre: "Informatización del proceso de enseñanza", criterio_id: "4" },
    { codigo: "4.3", nombre: "Formación ciudadana", criterio_id: "4" },
    { codigo: "4.4", nombre: "Formación práctica", criterio_id: "4" },
    { codigo: "4.5", nombre: "Biblioteca", criterio_id: "4" },
    // Criterio 5: Investigación + D + i
    { codigo: "5.1", nombre: "I+D y publicaciones", criterio_id: "5" },
    { codigo: "5.2", nombre: "Innovación", criterio_id: "5" },
    // Criterio 6: Vinculación
    { codigo: "6.1", nombre: "Planificación y ejecución de la vinculación", criterio_id: "6" },
    { codigo: "6.2", nombre: "Presencia en la comunidad", criterio_id: "6" }
  ]);
  console.log("✅ Subcriterios insertados");
  process.exit();
}
seedSubcriterios();
