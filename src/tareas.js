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
  mkdirSync(dirname(rutaDatos), { recursive: true });
  writeFileSync(rutaDatos, JSON.stringify(tareas, null, 2), "utf8");

  return tarea;
}
