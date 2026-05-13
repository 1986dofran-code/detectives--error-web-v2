# Bitácora de depuración

Nombre del estudiante: ____________________________

Grupo: ____________________

Fecha: ____________________

## Registro de errores encontrados

| Nº | Archivo | Línea aproximada | Error encontrado | Tipo de error | Herramienta usada | Solución aplicada | ¿Funcionó? |
|---:|---|---:|---|---|---|---|---|
| 1 | index.html | 7 | Ruta CSS incorrecta: `href="estilos.css"` | Error de ruta | Pestaña Network / Red | Cambiar a `href="css/estilos.css"` | Sí |
| 2 | index.html | 13 | Etiqueta `<h1>` no cerrada: `<h1>...<h1>` | Error de etiqueta HTML | Inspector del navegador | Cambiar a `<h1>...</h1>` | Sí |
| 3 | index.html | 35 | Botón con `type="buttom"` (typo) | Error de sintaxis HTML | Panel de problemas VS Code | Cambiar a `type="submit"` | Sí |
| 4 | index.html | 79 | Ruta JS incorrecta: `src="app.js"` | Error de ruta | Pestaña Network / Red | Cambiar a `src="js/app.js"` | Sí |
| 5 | css/estilos.css | 18 | Propiedad mal escrita: `backgroud-color` | Error de estilo CSS | Panel de problemas VS Code | Cambiar a `background-color` | Sí |
| 6 | css/estilos.css | 32 | Propiedad mal escrita: `widht` | Error de estilo CSS | Panel de problemas VS Code | Cambiar a `width` | Sí |
| 7 | css/estilos.css | 35 | Propiedad mal escrita: `grid-template-colums` | Error de estilo CSS | Inspector del navegador | Cambiar a `grid-template-columns` | Sí |
| 8 | js/app.js | 6 | ID incorrecto: `"formRegistro"` no existe en HTML | Error de identificador id | Consola del navegador | Cambiar a `"form-registro"` | Sí |
| 9 | js/app.js | 10 | ID incorrecto: `"leche-litros"` no existe en HTML | Error de identificador id | Consola del navegador | Cambiar a `"litros-leche"` | Sí |
| 10 | js/app.js | 11 | ID incorrecto: `"maiz-kilos"` no existe en HTML | Error de identificador id | Consola del navegador | Cambiar a `"kilos-maiz"` | Sí |
| 11 | js/app.js | 12 | ID incorrecto: `"lluvia"` no existe en HTML | Error de identificador id | Consola del navegador | Cambiar a `"lluvia-mm"` | Sí |
| 12 | js/app.js | 20 | ID incorrecto: `"resultadoResumen"` no existe en HTML | Error de identificador id | Consola del navegador | Cambiar a `"resultado-resumen"` | Sí |
| 13 | js/app.js | 22 | ID incorrecto: `"tabla-registros"` no existe en HTML | Error de identificador id | Consola del navegador | Cambiar a `"cuerpo-registros"` | Sí |
| 14 | js/app.js | 30-32 | Valores del formulario guardados como texto sin convertir a número | Error lógico / tipo de dato | Pruebas manuales con datos conocidos | Usar `parseFloat()` en leche, maíz y lluvia | Sí |
| 15 | js/app.js | 52-53 | Promedio dividido siempre entre 6 en vez del total de registros | Error lógico en cálculos | Pruebas manuales con datos conocidos | Cambiar `/ 6` por `/ registros.length` | Sí |
| 16 | js/app.js | 62 | Lógica de alerta invertida: `promedioLeche > 25` alerta cuando debería ser `< 25` | Error lógico | Pruebas manuales con datos conocidos | Cambiar `>` por `<` | Sí |

## Clasificación de errores

Marca los tipos de errores que encontraste:

- [x] Error de ruta o archivo no encontrado.
- [x] Error de etiqueta HTML.
- [x] Error de estilo CSS.
- [x] Error de identificador `id`.
- [x] Error de ejecución en JavaScript.
- [x] Error lógico en cálculos.
- [ ] Error de validación de datos.
- [ ] Otro: ____________________________

## Herramientas usadas

- [x] Explorador de VS Code.
- [x] Panel de problemas de VS Code.
- [x] Consola del navegador.
- [x] Inspector del navegador.
- [x] Pestaña Network / Red.
- [x] Pruebas manuales con datos conocidos.

## Reflexión breve

1. ¿Cuál fue el error más difícil de corregir?

Respuesta: Los errores de IDs en JavaScript fueron los más difíciles porque requería comparar uno a uno cada `getElementById()` del script con los IDs reales definidos en el HTML, y había seis IDs incorrectos distintos.

2. ¿Qué herramienta te ayudó más?

Respuesta: La consola del navegador fue la más útil porque mostraba directamente el mensaje `Cannot read properties of null` indicando qué ID no se encontraba, lo que permitía localizar el error de forma precisa.

3. ¿Qué aprendiste sobre la importancia de probar antes de entregar?

Respuesta: Aprendí que un error pequeño como un typo en un ID o en una ruta puede hacer que toda la funcionalidad de la página falle. Probar antes de entregar permite detectar estos problemas a tiempo y garantizar que el sistema funcione correctamente para el usuario final.
