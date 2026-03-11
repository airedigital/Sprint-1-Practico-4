// ============================================================================
// services/tareaService.mjs — SERVICIO (Lógica de negocio)
// ============================================================================
// El Servicio es el "cerebro" de la aplicación.
// Coordina entre el Controlador y el Repositorio, o sea el nexo entre lo que
// pide el cliente y dónde está guardada la info.
// ============================================================================
// Importa la capa de persistencia (repositorio)
import TareaRepository from '../repository/tareaRepository.mjs';
import Tarea from '../models/tarea.mjs'; // Importa el modelo de Tarea, la clase que define cada tarea

// Instancia el repositorio para manejar las tareas
// Creamos una instancia del repositorio para usar sus métodos en los servicios
// (como si fuera el cajero del banco, el repo guarda y trae datos)
const tareaRepo = new TareaRepository();

// Servicio para obtener todas las tareas
export function listarTareas() {
  // Obtiene todas las tareas desde la capa de persistencia
  // le pedimos todo el lote al repo y se lo devolvemos al controller
  return tareaRepo.obtenerTodas();
}

// Servicio para obtener una tarea por id
export function obtenerPorId(id) {
  // simplemente delega la búsqueda al repo y devuelve lo que venga
  return tareaRepo.obtenerPorId(id);
}

// Servicio para crear una nueva tarea
export function crearTarea(id, titulo, descripcion, completado = false) {
  // Agarramos la lista vieja
  const tareas = tareaRepo.obtenerTodas();
  // Armamos el objeto tarea nuevo con el modelo
  const nuevaTarea = new Tarea(id, titulo, descripcion, completado);
  // lo mandamos al arreglo
  tareas.push(nuevaTarea);
  // guardamos todo el lote otra vez en el archivo
  tareaRepo.guardar(tareas);
  return nuevaTarea; // devolvemos la tarea recién hecha
}

// Servicio para actualizar una tarea existente
export function actualizar(id, datosActualizados) {
  const tareas = tareaRepo.obtenerTodas();
  const indice = tareas.findIndex((t) => t.id === Number(id));
  if (indice === -1) return null; // si no la encontrás devolvés null para que el controller ponga 404
  tareas[indice] = { ...tareas[indice], ...datosActualizados, id: Number(id) }; // mezclamos los datos
  tareaRepo.guardar(tareas); // reescribimos todo en el archivo
  return tareas[indice];
}

// Servicio para eliminar una tarea
export function eliminar(id) {
  // mandamos al repo que la saque y devolvemos lo que nos tire (true/false)
  return tareaRepo.eliminar(id);
}


// Servicio para obtener solo las tareas completadas
export function listarTareasCompletadas() {
  // Obtiene todas las tareas desde la capa de persistencia
  const tareas = tareaRepo.obtenerTodas();
  // Filtra las tareas completadas
  return tareas.filter(tarea => tarea.completado); // devolvemos solo las que tienen completado en true
}