// ============================================================================
// repository/tareaRepository.mjs — REPOSITORIO DE TAREAS
// ============================================================================
// El Repositorio es una CLASE que maneja las operaciones CRUD sobre las tareas.
// Trabaja con objetos JSON directamente desde el DataSource.
// ============================================================================
import { leerTareas, escribirTareas } from "./tareasDataSource.mjs";

// creamos una clase para manejar las tareas de forma estructurada, con métodos para cada operación CRUD
export default class TareaRepository {
  // Obtener TODAS las tareas del archivo
  obtenerTodas() {
    // simplemente delegamos al data source y devolvemos lo que haya
    return leerTareas(); // Ya vienen como array de objetos JSON
  }

  // Obtener UNA tarea por su id
  obtenerPorId(id) {
    const tareas = leerTareas();
    // buscamos en el arreglo la que tenga el id que nos pasó el cliente
    const tarea = tareas.find((t) => t.id === Number(id));
    return tarea || null; // si no existe, devolvemos null para que lo maneje el servicio
  }

  // Guardar todas las tareas al archivo (reemplaza todo el contenido)
  guardar(tareas) {
    // escribimos todo el listado de una, pibe
    escribirTareas(tareas);
  }

  // Eliminar una tarea por su id
  eliminar(id) {
    const tareas = leerTareas();
    const indice = tareas.findIndex((t) => t.id === Number(id));
    if (indice === -1) return false; // si no la encontrás, devolvés false
    tareas.splice(indice, 1); // sacás la que corresponde
    escribirTareas(tareas); // y reescribís el archivo
    return true; // avisás que se la mandaste al archivo
  }
}
