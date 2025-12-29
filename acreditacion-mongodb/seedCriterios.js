const connectDB = require("./db");

async function seedCriterios() {
  const db = await connectDB();
  await db.collection("criterios").deleteMany({});
  await db.collection("criterios").insertMany([
    { codigo: "1", nombre: "Organización", descripcion: "Procesos de planificación y gestión social" },
    { codigo: "2", nombre: "Infraestructura", descripcion: "Condiciones físicas y tecnológicas" },
    { codigo: "3", nombre: "Profesores", descripcion: "Selección, formación y remuneraciones" },
    { codigo: "4", nombre: "Docencia", descripcion: "Formación académica y práctica" },
    { codigo: "5", nombre: "Investigación + Desarrollo e Innovación", descripcion: "I+D, publicaciones, innovación" },
    { codigo: "6", nombre: "Vinculación con la Sociedad", descripcion: "Planificación, ejecución y presencia" }
  ]);
  console.log("✅ Criterios insertados");
  process.exit();
}
seedCriterios();
