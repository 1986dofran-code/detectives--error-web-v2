# Micro-quiz: pruebas y depuración inicial

Nombre: ____________________________

Fecha: ____________________________

Responde de forma breve.

1. ¿Qué significa probar un programa?

Significa ejecutar el programa con datos conocidos para verificar que produce los resultados esperados y que no presenta errores de funcionamiento.

2. ¿Qué significa depurar un programa?

Significa identificar, analizar y corregir los errores (bugs) que impiden que el programa funcione correctamente.

3. ¿Cuál es la diferencia entre error de sintaxis y error lógico?

Un error de sintaxis es cuando el código está mal escrito y el navegador no puede interpretarlo (por ejemplo, una etiqueta HTML mal cerrada). Un error lógico es cuando el código se ejecuta sin fallar pero produce resultados incorrectos (por ejemplo, dividir siempre entre 6 en vez del número real de registros).

4. ¿Qué herramienta del navegador permite ver errores de JavaScript?

La consola del navegador, accesible con F12 o Ctrl+Shift+I, pestaña Console / Consola.

5. ¿Qué indica un error `404` al cargar un archivo CSS o JS?

Indica que el archivo no fue encontrado en la ruta especificada. Generalmente se debe a una ruta incorrecta o a que el archivo no existe en esa ubicación.

6. ¿Por qué es importante revisar las rutas de los archivos?

Porque si la ruta es incorrecta, el navegador no puede cargar el archivo CSS o JS, lo que hace que la página no tenga estilos o no funcione. La ruta debe coincidir exactamente con la ubicación real del archivo en el proyecto.

7. ¿Qué función cumple `document.getElementById()`?

Busca y retorna el elemento HTML que tiene el atributo `id` igual al valor indicado. Si no existe ningún elemento con ese ID, retorna `null`.

8. ¿Qué puede pasar si el `id` del HTML no coincide con el usado en JavaScript?

`document.getElementById()` retorna `null` y cualquier operación sobre ese valor genera un error de ejecución en la consola, impidiendo que el script funcione.

9. ¿Por qué los datos de un formulario deben convertirse a número antes de hacer cálculos?

Porque los valores de los campos de formulario siempre llegan como texto (string). Si se suman sin convertir, JavaScript los concatena en vez de sumarlos. Por ejemplo, `"36" + "34"` da `"3634"` en vez de `70`.

10. ¿Qué diferencia hay entre `"36"` y `36` en JavaScript?

`"36"` es un string (texto) y `36` es un número. Con strings el operador `+` concatena; con números realiza la suma aritmética. Para convertir se puede usar `parseFloat()` o `Number()`.

11. ¿Para qué sirve el panel de problemas de VS Code?

Muestra advertencias y errores detectados por el editor en los archivos del proyecto, como propiedades CSS mal escritas o etiquetas HTML incorrectas, sin necesidad de ejecutar el código.

12. ¿Qué es una prueba con datos conocidos?

Es ingresar al sistema valores cuyo resultado correcto ya se conoce de antemano, para verificar que el programa calcula y muestra exactamente lo esperado.

13. ¿Por qué conviene corregir un error a la vez?

Porque si se corrigen varios errores al mismo tiempo y algo sigue fallando, es difícil saber cuál corrección funcionó y cuál no. Corregir uno a uno permite confirmar el efecto de cada cambio y documentarlo con precisión.

14. ¿Qué evidencia debes registrar en la bitácora de depuración?

El archivo afectado, la línea aproximada, la descripción del error, el tipo de error, la herramienta usada para detectarlo, la solución aplicada y si la corrección funcionó.

15. ¿Cómo aplicarías la depuración en la creación de una página web para tu comunidad?

Antes de publicar la página, la probaría con datos reales de la comunidad usando herramientas como la consola del navegador y el inspector. Verificaría que todos los cálculos sean correctos, que los archivos carguen bien y que el diseño se vea correctamente en distintos dispositivos. Documentaría cada error encontrado para mejorar el proceso en futuros proyectos.
