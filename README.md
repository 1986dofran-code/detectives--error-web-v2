# Detectives del error en una pagina web rural - Version 2

Proyecto educativo para practicar depuracion inicial de HTML, CSS y JavaScript.

La aplicacion principal vive en `app-con-errores/` y el resto de carpetas contiene datos, guias, evidencias y herramientas de apoyo.

## Que incluye

- Una pagina web con errores intencionales para diagnosticar y corregir.
- Datos de prueba en formato CSV.
- Casos de prueba y resultados esperados.
- Bitacoras, listas de chequeo, glosario y micro-quiz.
- Pistas graduales para orientar la depuracion.
- Un validador basico en Python para revisar algunos resultados.

## Estructura del proyecto

```text
.
├─ index.html
├─ README.md
├─ abrir-en-vscode.code-workspace
├─ app-con-errores/
│  ├─ index.html
│  ├─ css/estilos.css
│  └─ js/app.js
├─ datos/
│  ├─ casos-de-prueba.md
│  └─ produccion_finca_esperanza.csv
├─ evidencias/
│  ├─ entrega-final.md
│  ├─ glosario-comandos-y-menus.md
│  ├─ lista-chequeo.md
│  ├─ micro-quiz.md
│  ├─ plantilla-bitacora.md
│  ├─ rubrica.md
│  └─ image.png
├─ herramientas/
│  └─ validador-basico.py
└─ pistas/
   └─ pistas-graduales.md
```

## Como abrirlo en local

1. Abre la carpeta del proyecto en Visual Studio Code.
2. Entra a `app-con-errores/index.html`.
3. Abre el archivo con Live Server o directamente en tu navegador.
4. Observa los errores, usa la consola y corrige el proyecto paso a paso.

## Pruebas sugeridas

- Carga los datos de `datos/produccion_finca_esperanza.csv`.
- Revisa `datos/casos-de-prueba.md` para comparar resultados.
- Completa `evidencias/entrega-final.md` con tus capturas y respuestas.

## Validador basico

Si quieres ejecutar una verificacion rapida desde la carpeta principal:

```bash
python herramientas/validador-basico.py
```

## GitHub Pages

Este repositorio ya tiene una `index.html` en la raiz para que GitHub Pages abra la aplicacion automaticamente.

Para publicarlo:

1. Ve a `Settings`.
2. Abre `Pages`.
3. En `Build and deployment`, elige `Deploy from a branch`.
4. Selecciona la rama `main` y la carpeta `/ (root)`.
5. Espera unos minutos y abre la URL publicada.

## Nota

El proyecto esta pensado para aprender a diagnosticar, justificar y documentar correcciones tecnicas, no solo para hacer que la pagina funcione.
