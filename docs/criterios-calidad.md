# Criterios de aceptación

El gestor está dirigido a una persona que necesita organizar sus tareas desde la terminal. El alcance incluye crear, consultar, cambiar el estado y eliminar tareas almacenadas en un archivo JSON local. Los riesgos principales son que una operación modifique la tarea equivocada, que una entrada inválida altere los datos y que las tareas se pierdan entre ejecuciones.

| Necesidad | Atributo ISO/IEC 25010 | Requisito | Métrica y criterio | Método de prueba | Evidencia | Decisión |
| --- | --- | --- | --- | --- | --- | --- |
| Gestionar las tareas personales | Adecuación funcional | RF-01. Crear, consultar, cambiar el estado y eliminar tareas | 4 de 4 operaciones producen el resultado esperado | Ejecutar un caso positivo por operación | CP-01 a CP-04 aprobados | Cumple |
| Entender por qué una operación se rechaza | Usabilidad | RNF-01. Mostrar un mensaje específico cuando falte el título, el ID no exista o el estado no sea válido | 3 de 3 entradas inválidas se rechazan con un mensaje específico y conservan los datos | Ejecutar los tres casos negativos y comparar los datos antes y después | CP-05 a CP-07 aprobados | Cumple |
| Conservar las tareas al reiniciar el programa | Fiabilidad | RNF-02. Recuperar las tareas guardadas al iniciar un nuevo proceso de Node.js | 100 % de las tareas preparadas se recuperan con el mismo ID, título y estado | Guardar tareas, cerrar el proceso y consultar desde un proceso nuevo | CP-08 aprobado. Dos tareas recuperadas de dos | Cumple |

Para recomendar la entrega, se deben ejecutar los ocho casos previstos, cumplir los tres criterios de la matriz y registrar cero defectos críticos abiertos. La proporción de tareas recuperadas se usará como métrica técnica.

## Resultado de la validación

La [salida TAP](evidencia-pruebas.txt) respalda el resultado de los ocho casos definidos en el [plan de pruebas](plan-pruebas.md).

| Indicador | Cálculo | Resultado |
| --- | --- | --- |
| Tasa de ejecución | 8 ejecutados / 8 planificados × 100 | 100 % |
| Porcentaje de aprobación | 8 aprobados / 8 ejecutados × 100 | 100 % |
| Tasa de recuperación | 2 tareas recuperadas / 2 tareas preparadas × 100 | 100 % |
| Defectos abiertos por severidad | Críticos / altos / medios / bajos | 0 / 0 / 0 / 0 |

**Dictamen: aceptable** para el uso académico individual y secuencial en el ambiente evaluado. Los tres criterios se cumplieron. El fallo de lectura inducido en CP-08 formó parte del procedimiento y su detección fue el comportamiento esperado.

Las mejoras se priorizan por el impacto potencial en los datos:

1. **Alta.** Escribir en un archivo temporal y sustituir el JSON al completar la escritura. Verificar que una interrupción conserve una versión legible.
2. **Media.** Incorporar un respaldo y un procedimiento de restauración documentado. Repetir CP-08 con el nuevo procedimiento y verificar los campos recuperados.
3. **Media.** Ampliar la evaluación de concurrencia antes de admitir operaciones simultáneas. Ejecutar dos escrituras sobre el mismo archivo y verificar que se conservan ambas tareas.
