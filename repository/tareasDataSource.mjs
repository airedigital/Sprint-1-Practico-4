// ============================================================================
// repository/tareasDataSource.mjs — FUENTE DE DATOS
// ============================================================================
// Este archivo se encarga de LEER y ESCRIBIR el archivo "tareas.txt".
// El .txt contiene un array JSON con objetos de tareas.
// Es la capa más baja: toca el disco duro directamente.
// Usa operaciones SÍNCRONAS para que el resto de capas sea síncrono.
// ============================================================================
import fs from "fs"; // Módulo de Node para leer/escribir archivos (síncrono)
import { fileURLToPath } from "url"; // Convierte URL del módulo a ruta de archivo
import path from "path"; // Utilidades para construir rutas

// Calcular la ruta hacia "tareas.txt" (está en la raíz del proyecto)
// esto se hace para tener compatibilidad con cualquier sistema operativo (windows, linux)
const archivoActual = fileURLToPath(import.meta.url); // Ruta completa de ESTE archivo (servidorclase/repository/tareasDataSource.mjs)
const carpetaActual = path.dirname(archivoActual); // Carpeta donde está ESTE archivo (tareasDataSource.mjs)
const rutaAlArchivo = path.join(carpetaActual, "..", "tareas.txt"); // Ruta al .txt (una carpeta arriba, luego "tareas.txt")

// Leer todas las tareas del archivo (devuelve un array de objetos)
export function leerTareas() {
  try {
    const contenido = fs.readFileSync(rutaAlArchivo, { encoding: "utf8" });
    const textoLimpio = contenido.trim();
    if (textoLimpio === "") return []; // si el archivo está vacío, devolvés un arreglo vacío, no rompes nada
    return JSON.parse(textoLimpio);    // parseamos el JSON del .txt y lo mandamos de vuelta
  } catch (error) {
    if (error.code === "ENOENT") return []; // si no existe el archivo, tampoco hay tareas, devolvés []
    throw error; // cualquier otra cagada, la tirás para arriba
  }
}

// Escribir todas las tareas al archivo (reemplaza el contenido completo)
// Recibe un array de objetos y lo guarda como JSON formateado en el .txt
export function escribirTareas(tareas) {
  const contenido = JSON.stringify(tareas, null, 2); // convertimos a JSON con formato legible
  fs.writeFileSync(rutaAlArchivo, contenido, { encoding: "utf8" }); // escribimos el archivo de nuevo
}
