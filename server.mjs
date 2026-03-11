import express from "express";
import {
  listarTareasController,
  listarCompletadasController,
  obtenerTareaController,
  crearTareaController,
  actualizarTareaController,
  eliminarTareaController,
} from "./controllers/tareaController.mjs";

const app = express(); // creamos la app de express
const PORT = 3001; // puerto donde va a escuchar

// Middleware para parsear JSON en el body de las peticiones
app.use(express.json()); // agarramos lo que venga en JSON y lo ponemos en req.body

// Rutas CRUD para tareas
app.get("/tareas", listarTareasController);                    // Listar todas
app.get("/tareas/:id", obtenerTareaController);                // Obtener una por id
app.post("/tareas", crearTareaController);                      // Crear nueva
app.put("/tareas/:id", actualizarTareaController);             // Actualizar por id
app.delete("/tareas/:id", eliminarTareaController);            // Eliminar por id

app.get("/tareas/completadas", listarCompletadasController);  // Listar completadas

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`); // aviso en consola cuando arranca
});
