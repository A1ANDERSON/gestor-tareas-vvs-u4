# Gestor de tareas | VVS Unidad 4

Aplicación de terminal para crear, listar, completar y eliminar tareas. Usa un archivo JSON local y está diseñada para uso individual y secuencial.

## Requisitos y ejecución

Se requiere Node.js 22 o posterior. El gestor y las pruebas usan módulos incluidos en Node.js, sin dependencias por instalar. La evaluación de referencia se ejecutó en Windows con Node.js 26.13.1.

Desde la raíz del repositorio:

```text
node src/cli.js crear "Preparar la entrega"
node src/cli.js listar
node src/cli.js estado ID completada
node src/cli.js listar
node src/cli.js eliminar ID
```

Sustituye `ID` por el identificador que devuelve `crear`. Los estados admitidos son `pendiente` y `completada`. El gestor guarda las tareas en `data/tareas.json`. La variable de entorno `TAREAS_ARCHIVO` permite elegir otro archivo.

## Pruebas y evidencia

```text
npm test
node --test --test-reporter=tap tests/tareas.test.js
```

Cada caso inicia la aplicación desde un proceso de Node.js y utiliza un archivo temporal independiente. Para reproducir y guardar la salida en PowerShell:

```powershell
$salida = node --test --test-reporter=tap tests/tareas.test.js 2>&1
$codigo = $LASTEXITCODE
$salida | Set-Content -Encoding utf8 docs/evidencia-pruebas.txt
$salida
"Código de salida: $codigo"
```

- [`src/`](src/) contiene la interfaz de terminal y las operaciones del gestor.
- [`tests/`](tests/) contiene los ocho casos automatizados.
- [Plan de pruebas](docs/plan-pruebas.md) detalla procedimientos y resultados esperados.
- [Matriz de calidad](docs/criterios-calidad.md) recoge criterios, métricas, dictamen y mejoras.
- [Evidencia de ejecución](docs/evidencia-pruebas.txt) conserva la salida TAP de la validación.
