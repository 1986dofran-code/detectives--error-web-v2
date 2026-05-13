// Actividad: Detectives del error en una página web rural
// Errores corregidos durante la actividad de depuración.

const registros = [];

const form = document.getElementById("form-registro");

const fechaInput = document.getElementById("fecha");
const lecheInput = document.getElementById("litros-leche");
const maizInput = document.getElementById("kilos-maiz");
const lluviaInput = document.getElementById("lluvia-mm");
const observacionInput = document.getElementById("observacion");

const totalLecheSalida = document.getElementById("total-leche");
const promedioLecheSalida = document.getElementById("promedio-leche");
const totalMaizSalida = document.getElementById("total-maiz");
const promedioMaizSalida = document.getElementById("promedio-maiz");

const resultado = document.getElementById("resultado-resumen");

const tabla = document.getElementById("cuerpo-registros");
const grafico = document.getElementById("grafico-leche");

form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const fecha = fechaInput.value;

  const leche = parseFloat(lecheInput.value);
  const maiz = parseFloat(maizInput.value);
  const lluvia = parseFloat(lluviaInput.value);
  const observacion = observacionInput.value;

  if (fecha === "") {
    alert("Debes ingresar el día o la fecha.");
    return;
  }

  registros.push({ fecha, leche, maiz, lluvia, observacion });

  actualizarResumen();
  actualizarTabla();
  actualizarGrafico();

  form.reset();
});

function actualizarResumen() {
  const totalLeche = registros.reduce((acumulado, item) => acumulado + item.leche, 0);
  const totalMaiz = registros.reduce((acumulado, item) => acumulado + item.maiz, 0);

  const promedioLeche = totalLeche / registros.length;
  const promedioMaiz = totalMaiz / registros.length;

  totalLecheSalida.textContent = totalLeche.toFixed(2) + " L";
  promedioLecheSalida.textContent = promedioLeche.toFixed(2) + " L";
  totalMaizSalida.textContent = totalMaiz.toFixed(2) + " kg";
  promedioMaizSalida.textContent = promedioMaiz.toFixed(2) + " kg";

  if (promedioLeche < 25) {
    resultado.textContent = "Alerta: la producción de leche está baja.";
    resultado.className = "resultado critico";
  } else {
    resultado.textContent = "Producción normal. Continúa registrando datos.";
    resultado.className = "resultado";
  }
}

function actualizarTabla() {
  tabla.innerHTML = "";

  registros.forEach((item) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${item.fecha}</td>
      <td>${item.leche} L</td>
      <td>${item.maiz} kg</td>
      <td>${item.lluvia} mm</td>
      <td>${item.observacion}</td>
    `;
    tabla.appendChild(fila);
  });
}

function actualizarGrafico() {
  grafico.innerHTML = "";

  registros.forEach((item) => {
    const barra = document.createElement("div");
    barra.className = "barra";

    const ancho = item.leche * 2;

    barra.innerHTML = `
      <strong>${item.fecha}: ${item.leche} L</strong>
      <span style="width: ${ancho}px"></span>
    `;

    grafico.appendChild(barra);
  });
}
