import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const rutaCli = fileURLToPath(new URL("../src/cli.js", import.meta.url));

function prepararPrueba(t) {
  const carpeta = mkdtempSync(join(tmpdir(), "gestor-vvs-"));
  t.after(() => rmSync(carpeta, { recursive: true, force: true }));

  const ruta = join(carpeta, "tareas.json");

  function ejecutar(...argumentos) {
    const resultado = spawnSync(process.execPath, [rutaCli, ...argumentos], {
      encoding: "utf8",
      env: { ...process.env, TAREAS_ARCHIVO: ruta },
    });

    assert.ifError(resultado.error);
    return resultado;
  }

  function leer() {
    return JSON.parse(readFileSync(ruta, "utf8"));
  }

  function crear(titulo) {
    const resultado = ejecutar("crear", titulo);
    assert.equal(resultado.status, 0, resultado.stderr);
    return leer().find((tarea) => tarea.titulo === titulo);
  }

  function verificarRechazo(mensaje, ...argumentos) {
    const antes = readFileSync(ruta, "utf8");
    const resultado = ejecutar(...argumentos);

    assert.equal(resultado.status, 1);
    assert.equal(resultado.stderr.trim(), `Error: ${mensaje}`);
    assert.equal(readFileSync(ruta, "utf8"), antes);
  }

  return { ruta, ejecutar, leer, crear, verificarRechazo };
}

test("CP-01 crea una tarea pendiente con ID y titulo", (t) => {
  const { crear } = prepararPrueba(t);
  const tarea = crear("Preparar la entrega");

  assert.ok(tarea.id);
  assert.equal(tarea.titulo, "Preparar la entrega");
  assert.equal(tarea.estado, "pendiente");
});

test("CP-02 lista las dos tareas guardadas", (t) => {
  const { crear, ejecutar } = prepararPrueba(t);
  crear("Estudiar");
  crear("Entregar");

  const resultado = ejecutar("listar");

  assert.equal(resultado.status, 0, resultado.stderr);
  assert.ok(resultado.stdout.includes("Estudiar"));
  assert.ok(resultado.stdout.includes("Entregar"));
});

test("CP-03 cambia el estado de la tarea indicada", (t) => {
  const { crear, ejecutar, leer } = prepararPrueba(t);
  const tarea = crear("Leer la consigna");

  const resultado = ejecutar("estado", tarea.id, "completada");

  assert.equal(resultado.status, 0, resultado.stderr);
  assert.deepEqual(leer(), [{ ...tarea, estado: "completada" }]);
});

test("CP-04 elimina solo la tarea con el ID indicado", (t) => {
  const { crear, ejecutar, leer } = prepararPrueba(t);
  const tarea = crear("Borrar");
  const otra = crear("Conservar");

  const resultado = ejecutar("eliminar", tarea.id);

  assert.equal(resultado.status, 0, resultado.stderr);
  assert.deepEqual(leer(), [otra]);
});

test("CP-05 rechaza crear con titulo vacio", (t) => {
  const { crear, verificarRechazo } = prepararPrueba(t);
  crear("Conservar");

  verificarRechazo("El título es obligatorio.", "crear");
});

test("CP-06 rechaza eliminar un ID inexistente", (t) => {
  const { crear, verificarRechazo } = prepararPrueba(t);
  crear("Conservar");

  verificarRechazo(
    "La tarea indicada no existe.",
    "eliminar",
    "id-inexistente",
  );
});

test("CP-07 rechaza un estado invalido", (t) => {
  const { crear, verificarRechazo } = prepararPrueba(t);
  const tarea = crear("Conservar");

  verificarRechazo(
    "El estado debe ser pendiente o completada.",
    "estado",
    tarea.id,
    "archivada",
  );
});

test("CP-08 recupera las tareas al restaurar el JSON y reiniciar", (t) => {
  const { ruta, crear, ejecutar, leer } = prepararPrueba(t);
  crear("Preparar");
  const tarea = crear("Revisar");
  const cambio = ejecutar("estado", tarea.id, "completada");

  assert.equal(cambio.status, 0, cambio.stderr);
  const esperadas = leer();
  const respaldo = readFileSync(ruta, "utf8");

  writeFileSync(ruta, "{", "utf8");
  const fallo = ejecutar("listar");
  assert.equal(fallo.status, 1);
  assert.match(fallo.stderr, /^Error:/);

  writeFileSync(ruta, respaldo, "utf8");
  const recuperacion = ejecutar("listar");
  assert.equal(recuperacion.status, 0, recuperacion.stderr);
  assert.deepEqual(leer(), esperadas);

  const filas = recuperacion.stdout.split(/\r?\n/);
  const recuperadas = esperadas.filter(({ id, titulo, estado }) =>
    filas.some(
      (fila) =>
        fila.includes(id) && fila.includes(titulo) && fila.includes(estado),
    ),
  );

  t.diagnostic(`Tareas recuperadas: ${recuperadas.length}/${esperadas.length}`);
  assert.equal(recuperadas.length, esperadas.length);
});
