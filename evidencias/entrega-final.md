# Entrega final de la actividad

Nombre: ____________________________

Grupo: ____________________

Fecha: ____________________

## 1. Resumen del trabajo realizado

Se abrió el proyecto `app-con-errores` en Visual Studio Code y se ejecutó la página en el navegador. Se identificaron errores en los tres archivos del proyecto (HTML, CSS y JavaScript) usando herramientas de diagnóstico como la consola del navegador, el inspector, la pestaña Network y el panel de problemas de VS Code. Una vez identificados los 16 errores, se corrigieron uno a uno y se verificó el funcionamiento ingresando los 7 registros de la semana de la Finca La Esperanza.

## 2. Errores principales corregidos

1. Ruta CSS incorrecta en `index.html`: `href="estilos.css"` corregido a `href="css/estilos.css"`.
2. Etiqueta `<h1>` no cerrada correctamente en `index.html`: `<h1>...<h1>` corregido a `<h1>...</h1>`.
3. Botón con `type="buttom"` en `index.html`: corregido a `type="submit"` para que el formulario funcione.
4. Ruta JS incorrecta en `index.html`: `src="app.js"` corregido a `src="js/app.js"`.
5. Propiedad CSS `backgroud-color` corregida a `background-color` en `estilos.css`.
6. Propiedad CSS `widht` corregida a `width` en `estilos.css`.
7. Propiedad CSS `grid-template-colums` corregida a `grid-template-columns` en `estilos.css`.
8. Seis IDs incorrectos en `app.js` que no coincidían con los definidos en el HTML (`formRegistro`, `leche-litros`, `maiz-kilos`, `lluvia`, `resultadoResumen`, `tabla-registros`).
9. Valores del formulario no convertidos a número: se agregó `parseFloat()` para leche, maíz y lluvia.
10. Promedio calculado dividiendo siempre entre 6: corregido a `/ registros.length`.
11. Lógica de alerta invertida: `promedioLeche > 25` corregido a `promedioLeche < 25`.

## 3. Herramientas usadas

Se usaron las siguientes herramientas de diagnóstico:
- **Explorador de VS Code**: para verificar la estructura real de carpetas y nombres de archivos.
- **Panel de problemas de VS Code**: para detectar errores de escritura en CSS y HTML.
- **Consola del navegador**: para identificar errores de JavaScript, especialmente los IDs no encontrados.
- **Inspector del navegador**: para verificar si los estilos CSS se aplicaban correctamente.
- **Pestaña Network / Red**: para confirmar que los archivos CSS y JS no cargaban por rutas incorrectas.
- **Pruebas manuales con datos conocidos**: para verificar que los cálculos de totales, promedios y alertas fueran correctos.

## 4. Resultados de prueba

Después de ingresar los 7 registros de la semana:

| Indicador | Resultado obtenido |
|---|---:|
| Total de leche | 214.00 L |
| Promedio diario de leche | 30.57 L |
| Total de maíz | 557.00 kg |
| Promedio diario de maíz | 79.57 kg |
| Total de lluvia | 100 mm |

El sistema mostró correctamente la alerta crítica al ingresar el registro del viernes (22 L de leche, 45 mm de lluvia).

## 5. Capturas requeridas

- Captura de la página funcionando: *(adjuntar imagen)*
- Captura de la consola sin errores críticos: *(adjuntar imagen)*
- Captura de la tabla de registros: *(adjuntar imagen)*

## 6. Reflexión final

La depuración inicial es fundamental para crear páginas web confiables. Durante esta actividad aprendí que errores aparentemente pequeños, como un typo en un nombre de propiedad CSS o un ID mal escrito en JavaScript, pueden hacer que toda la funcionalidad de una página falle por completo. Usar herramientas de diagnóstico de forma sistemática, siguiendo el ciclo observar → probar → leer error → formular hipótesis → corregir → ejecutar → documentar, permite encontrar y resolver los problemas de manera ordenada y eficiente, lo cual es una práctica esencial en el desarrollo web profesional.
