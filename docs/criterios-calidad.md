# Criterios de aceptación

El gestor está dirigido a una persona que necesita organizar sus tareas desde la terminal. El alcance incluye crear, consultar, cambiar el estado y eliminar tareas almacenadas en un archivo JSON local. Los riesgos principales son que una operación modifique la tarea equivocada, que una entrada inválida altere los datos y que las tareas se pierdan entre ejecuciones.

| Necesidad | Atributo ISO/IEC 25010 | Requisito | Métrica y criterio | Método de prueba | Evidencia | Decisión |
| --- | --- | --- | --- | --- | --- | --- |
| Gestionar las tareas personales | Adecuación funcional | RF-01. Crear, consultar, cambiar el estado y eliminar tareas | 4 de 4 operaciones producen el resultado esperado | Ejecutar un caso positivo por operación | Pendiente de ejecución | Pendiente |
| Entender por qué una operación se rechaza | Usabilidad | RNF-01. Mostrar un mensaje específico cuando falte el título, el ID no exista o el estado no sea válido | 3 de 3 entradas inválidas se rechazan con un mensaje específico y conservan los datos | Ejecutar los tres casos negativos y comparar los datos antes y después | Pendiente de ejecución | Pendiente |
| Conservar las tareas al reiniciar el programa | Fiabilidad | RNF-02. Recuperar las tareas guardadas al iniciar un nuevo proceso de Node.js | 100 % de las tareas preparadas se recuperan con el mismo ID, título y estado | Guardar tareas, cerrar el proceso y consultar desde un proceso nuevo | Pendiente de ejecución | Pendiente |

Para recomendar la entrega, se deben ejecutar los ocho casos previstos, cumplir los tres criterios de la matriz y registrar cero defectos críticos abiertos. La proporción de tareas recuperadas se usará como métrica técnica.
