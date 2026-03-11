// ============================================================================
// models/tarea.mjs — MODELO (la "M" de MVC)
// ============================================================================
// Este archivo define el modelo Tarea, encapsulando tanto los atributos como
// los métodos necesarios para manipular los datos de una tarea.
// ============================================================================

// acá exportamos la clase que representa la tarea en nuestro sistema
export default class Tarea {
  constructor(id, titulo, descripcion, completado = false) {
    // cada vez que creamos una nueva tarea, le clavamos estos campos
    this.id = id;                     // Identificador único que no se repite
    this.titulo = titulo;             // el nombre que le ponemos a la tarea
    this.descripcion = descripcion;   // el texto con lo que hay que hacer
    this.completado = completado;     // si ya está hecha o no, false por defecto
  }
}
// estructura de los datos de el JSON