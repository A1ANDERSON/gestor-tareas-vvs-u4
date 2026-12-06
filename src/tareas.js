import { randomUUID } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export function listarTareas(rutaDatos) {
  try {
    return JSON.parse(readFileSync(rutaDatos, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

export function crearTarea(rutaDatos, titulo) {
  const tituloLimpio = titulo.trim();

  if (!tituloLimpio) {
    throw new Error("El título es obligatorio.");
  }

  const tareas = listarTareas(rutaDatos);
  const tarea = {
    id: randomUUID(),
    titulo: tituloLimpio,
    estado: "pendiente",
  };

  tareas.push(tarea);
  guardarTareas(rutaDatos, tareas);

  return tarea;
}

function guardarTareas(rutaDatos, tareas) {
  mkdirSync(dirname(rutaDatos), { recursive: true });
  writeFileSync(rutaDatos, JSON.stringify(tareas, null, 2), "utf8");
}

function buscarIndiceTarea(tareas, id) {
  const indice = tareas.findIndex((tarea) => tarea.id === id);

  if (indice === -1) {
    throw new Error("La tarea indicada no existe.");
  }

  return indice;
}

export function cambiarEstado(rutaDatos, id, estado) {
  if (!["pendiente", "completada"].includes(estado)) {
    throw new Error("El estado debe ser pendiente o completada.");
  }

  const tareas = listarTareas(rutaDatos);
  const indice = buscarIndiceTarea(tareas, id);
  tareas[indice].estado = estado;
  guardarTareas(rutaDatos, tareas);

  return tareas[indice];
}

export function eliminarTarea(rutaDatos, id) {
  const tareas = listarTareas(rutaDatos);
  const indice = buscarIndiceTarea(tareas, id);
  const [tarea] = tareas.splice(indice, 1);
  guardarTareas(rutaDatos, tareas);

  return tarea;
}
