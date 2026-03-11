// ============================================================================
// controllers/tareaController.mjs — CONTROLADOR (la "C" de MVC)
// ============================================================================
// El Controlador recibe las peticiones HTTP del cliente,
// le pide los datos al Servicio, y devuelve la respuesta en JSON.
// ============================================================================

// importás el servicio donde está el laburo de las tareas
import * as tareaService from "../services/tareaService.mjs";

// GET /tareas — Obtener todas las tareas
export function listarTareasController(req, res) {
  try {
    // le pedimos al servicio que nos tire la lista de tareas
    const tareas = tareaService.listarTareas();
    // devolvemos el resultado en JSON, tranqui
    return res.json(tareas);
  } catch (error) {
    // si se pudre algo, mandamos un 500 con un mensaje de error
    return res.status(500).json({ error: "Error al leer las tareas" });
  }
}

// GET /tareas/completadas — Obtener solo las tareas completadas
export function listarCompletadasController(req, res) {
  try {
    // acá le pedimos al servicio las que ya están tachadas
    const tareas = tareaService.listarTareasCompletadas();
    // devolvemos esas
    return res.json(tareas);
  } catch (error) {
    // si falla, 500 con la posta
    return res.status(500).json({ error: "Error al leer las tareas completadas" });
  }
}

// GET /tareas/:id — Obtener una tarea por id
export function obtenerTareaController(req, res) {
  try {
    // sacamos el id de la url y vamos al servicio
    const tarea = tareaService.obtenerPorId(req.params.id);
    if (!tarea) 
      // si no existe, la metemos un 404, “no se encontró la posta”
      return res.status(404).json({ error: "Tarea no encontrada" });
    // si está, se la mandamos al cliente
    return res.json(tarea);
  } catch (error) {
    // cualquier otra macana, 500 de nuevo
    return res.status(500).json({ error: "Error al obtener la tarea" });
  }
}

// POST /tareas — Crear una nueva tarea
export function crearTareaController(req, res) {
  try {
    // destructuramos lo que vino del body (el cliente nos chapeó los datos)
    const { id, titulo, descripcion, completado } = req.body;
    // al servicio le damos los datos y nos devuelve la tarea creada
    const nueva = tareaService.crearTarea(id, titulo, descripcion, completado);
    // la devolvemos con código 201, “creada y de una”
    return res.status(201).json(nueva);
  } catch (error) {
    // si algo está mal en los datos, mandamos 400 con la razón
    return res.status(400).json({ error: error.message });
  }
}

// PUT /tareas/:id — Actualizar una tarea
export function actualizarTareaController(req, res) {
  try {
    // pedimos al servicio que actualice pasando id y lo que venga en el body
    const actualizada = tareaService.actualizar(req.params.id, req.body);
    if (!actualizada) 
      // si no encontró la tarea, respondemos 404
      return res.status(404).json({ error: "Tarea no encontrada" });
    // si salió todo piola, devolvemos la versión nueva
    return res.json(actualizada);
  } catch (error) {
    // error de servidor, 500
    return res.status(500).json({ error: "Error al actualizar la tarea" });
  }
}

// DELETE /tareas/:id — Eliminar una tarea
export function eliminarTareaController(req, res) {
  try {
    // le pedimos al servicio que la borre
    const eliminada = tareaService.eliminar(req.params.id);
    if (!eliminada) 
      // si no había nada que borrar, 404
      return res.status(404).json({ error: "Tarea no encontrada" });
    // mandamos un mensajito confirmando la eliminada
    return res.json({ mensaje: "Tarea eliminada correctamente" });
  } catch (error) {
    // cualquier cagada, 500
    return res.status(500).json({ error: "Error al eliminar la tarea" });
  }
}

