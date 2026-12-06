import { fileURLToPath } from "node:url";
import { crearTarea, listarTareas } from "./tareas.js";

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
    default:
      throw new Error('Uso: npm start -- crear "Título" | npm start -- listar');
  }
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
