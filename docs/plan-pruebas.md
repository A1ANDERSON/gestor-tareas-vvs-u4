# Plan de pruebas

El objetivo es verificar los criterios RF-01, RNF-01 y RNF-02 del gestor de tareas. La evaluación cubre los comandos de la aplicación y el almacenamiento local JSON. Se ejecutará en Windows con Node.js 26.13.1 mediante `node --test`. Cada caso usará un archivo temporal independiente. El estudiante se encarga del diseño, la ejecución y el registro de los resultados. Se evaluará el uso secuencial desde terminal, sin cobertura de acceso concurrente ni de otras plataformas.

Se priorizan la modificación de la tarea correcta, la conservación del JSON ante entradas inválidas y la recuperación de datos guardados después de un fallo de lectura. Se requiere una versión identificable en Git, Node.js instalado y los ocho casos listos. La ejecución se cierra cuando se han corrido los ocho casos y se han registrado sus resultados. La recomendación de entrega se rige por la [matriz de criterios](criterios-calidad.md).

| Caso | Tipo | Requisito | Preparación y acción | Resultado esperado |
| --- | --- | --- | --- | --- |
| CP-01 | Positivo | RF-01 | Crear una tarea titulada `Preparar la entrega` desde la terminal. | El comando devuelve éxito. El JSON contiene el título, un ID y el estado `pendiente`. |
| CP-02 | Positivo | RF-01 | Crear dos tareas y ejecutar `listar`. | La salida incluye los dos títulos. |
| CP-03 | Positivo | RF-01 | Crear una tarea y ejecutar `estado <id> completada`. | El comando devuelve éxito y el JSON registra `completada` para ese mismo ID. |
| CP-04 | Positivo | RF-01 | Crear dos tareas y eliminar una usando su ID. | El JSON conserva íntegra la otra tarea. |
| CP-05 | Negativo | RNF-01 | Guardar una tarea válida e intentar crear otra con título vacío. | Se muestra `El título es obligatorio.`, el proceso devuelve código 1 y el JSON permanece intacto. |
| CP-06 | Negativo | RNF-01 | Guardar una tarea e intentar eliminar un ID inexistente. | Se muestra `La tarea indicada no existe.`, el proceso devuelve código 1 y el JSON permanece intacto. |
| CP-07 | Negativo | RNF-01 | Guardar una tarea e intentar cambiar su estado a `archivada`. | Se muestra `El estado debe ser pendiente o completada.`, el proceso devuelve código 1 y el JSON permanece intacto. |
| CP-08 | Recuperación | RNF-02 | Guardar dos tareas y respaldar el JSON. Intentar listar con un JSON dañado, restaurar el respaldo y volver a listar en un proceso nuevo. | El programa señala el error mientras el JSON está dañado. Con el respaldo restaurado se recuperan 2 de 2 tareas con sus mismos IDs, títulos y estados. |

El archivo `docs/evidencia-pruebas.txt` registrará la salida de la ejecución. Por cada fallo se registrarán el caso, el resultado observado, la severidad y el estado. Si se corrige un defecto, se conservará evidencia de la reejecución.
