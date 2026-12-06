import { fileURLToPath } from "node:url";
import {
  cambiarEstado,
  crearTarea,
  eliminarTarea,
  listarTareas,
} from "./tareas.js";

const rutaDatos =
  process.env.TAREAS_ARCHIVO ??
  fileURLToPath(new URL("../data/tareas.json", import.meta.url));
const [comando, ...argumentos] = process.argv.slice(2);

try {
  switch (comando) {
    case "crear": {
      const tarea = crearTarea(rutaDatos, argumentos.join(" "));
      console.log(`Tarea creada: ${tarea.titulo} (${tarea.id})`);
      break;
    }
    case "listar":
      console.table(listarTareas(rutaDatos));
      break;

    case "estado": {
      const tarea = cambiarEstado(rutaDatos, argumentos[0], argumentos[1]);
      console.log(`Estado actualizado: ${tarea.titulo} → ${tarea.estado}`);
      break;
    }
    case "eliminar": {
      const tarea = eliminarTarea(rutaDatos, argumentos[0]);
      console.log(`Tarea eliminada: ${tarea.titulo}`);
      break;
    }
    default:
      throw new Error(
        'Uso: crear "Título" | listar | estado <id> <pendiente|completada> | eliminar <id>',
      );
  }
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
