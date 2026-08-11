const botonGenerar = document.querySelector("#generar-paleta");
const listaColores = document.querySelector("#lista-colores");
const selectorCantidad = document.querySelector("#cantidad-colores");

function generarColorHex() {
  const numeroAleatorio = Math.floor(Math.random() * 16777216);
  const codigoHex = numeroAleatorio.toString(16).padStart(6, "0");

  return `#${codigoHex.toUpperCase()}`;
}

function generarColorHsl() {
  const tono = Math.floor(Math.random() * 360);
  const saturacion = Math.floor(Math.random() * 61) + 40;
  const luminosidad = Math.floor(Math.random() * 41) + 30;

  return `hsl(${tono}, ${saturacion}%, ${luminosidad}%)`;
}

function obtenerFormatoSeleccionado() {
  const opcionSeleccionada = document.querySelector(
    'input[name="formato-color"]:checked',
  );

  return opcionSeleccionada.value;
}

function generarColor(formato) {
  if (formato === "hsl") {
    return generarColorHsl();
  }

  return generarColorHex();
}

function crearTarjetaColor(color) {
  const tarjeta = document.createElement("li");
  const muestra = document.createElement("div");
  const codigo = document.createElement("p");

  tarjeta.classList.add("tarjeta-color");
  muestra.classList.add("muestra-color");
  codigo.classList.add("codigo-color");

  muestra.style.backgroundColor = color;
  muestra.setAttribute("aria-hidden", "true");
  codigo.textContent = color;

  tarjeta.append(muestra, codigo);

  return tarjeta;
}

function mostrarPaleta() {
  const formatoSeleccionado = obtenerFormatoSeleccionado();
  const cantidadColores = Number(selectorCantidad.value);

  listaColores.replaceChildren();

  for (let i = 0; i < cantidadColores; i++) {
    const color = generarColor(formatoSeleccionado);
    const tarjeta = crearTarjetaColor(color);

    listaColores.append(tarjeta);
  }
}

botonGenerar.addEventListener("click", mostrarPaleta);

mostrarPaleta();
