const connectDB = require("./db");

async function seedUsuarios() {
  const db = await connectDB();
  await db.collection("usuarios").deleteMany({});
  await db.collection("usuarios").insertMany([
    // 5 administradores
    ...Array.from({ length: 5 }).map((_, i) => ({ nombre: `Admin ${i+1}`, rol: "administrador", activo: true })),
    // 10 analistas
    ...Array.from({ length: 10 }).map((_, i) => ({ nombre: `Analista ${i+1}`, rol: "analista_calidad", activo: true })),
    // 5 autoridades
    ...Array.from({ length: 5 }).map((_, i) => ({ nombre: `Autoridad ${i+1}`, rol: "autoridad_academica", activo: true }))
  ]);
  console.log("✅ Usuarios insertados");
  process.exit();
}
seedUsuarios();
