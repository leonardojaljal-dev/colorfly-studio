const botonGenerar = document.querySelector("#generar-paleta");
const listaColores = document.querySelector("#lista-colores");
const selectorCantidad = document.querySelector("#cantidad-colores");
const toast = document.querySelector("#toast");
let temporizadorToast;
let coloresPaleta = [];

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

function crearTarjetaColor(color, indice) {
  const tarjeta = document.createElement("li");
  const muestra = document.createElement("div");
  const codigo = document.createElement("p");
  const botonCopiar = document.createElement("button");
  const botonBloquear = document.createElement("button");

  tarjeta.classList.add("tarjeta-color");
  muestra.classList.add("muestra-color");
  codigo.classList.add("codigo-color");
  botonCopiar.classList.add("boton-copiar");
  botonBloquear.classList.add("boton-bloquear");

  if (color.bloqueado) {
    tarjeta.classList.add("bloqueada");
  }

  botonCopiar.type = "button";
  botonBloquear.type = "button";
  muestra.style.backgroundColor = color.valor;
  muestra.setAttribute("aria-hidden", "true");
  codigo.textContent = color.valor;
  botonCopiar.textContent = "Copiar";
  botonCopiar.setAttribute("aria-label", `Copiar color ${color.valor}`);
  botonBloquear.textContent = color.bloqueado ? "Desbloquear" : "Bloquear";
  botonBloquear.dataset.indice = String(indice);
  botonBloquear.setAttribute("aria-pressed", color.bloqueado);
  botonBloquear.setAttribute(
    "aria-label",
    `${botonBloquear.textContent} color ${color.valor}`,
  );
  botonCopiar.addEventListener("click", function () {
    copiarColor(color.valor);
  });
  botonBloquear.addEventListener("click", function () {
    cambiarBloqueo(color, indice);
  });

  tarjeta.append(muestra, codigo, botonCopiar, botonBloquear);

  return tarjeta;
}

async function copiarColor(color) {
  try {
    await navigator.clipboard.writeText(color);
    mostrarMensajeCopia();
  } catch (error) {
    console.error("No se pudo copiar el color.", error);
  }
}

function mostrarMensajeCopia() {
  clearTimeout(temporizadorToast);
  toast.textContent = "Color copiado";
  toast.hidden = false;

  temporizadorToast = setTimeout(function () {
    toast.hidden = true;
  }, 2000);
}

function mostrarTarjetas(indiceFoco) {
  listaColores.replaceChildren();

  coloresPaleta.forEach(function (color, indice) {
    const tarjeta = crearTarjetaColor(color, indice);

    listaColores.append(tarjeta);
  });

  if (indiceFoco !== undefined) {
    const botonBloquear = document.querySelector(
      `.boton-bloquear[data-indice="${indiceFoco}"]`,
    );

    botonBloquear.focus();
  }
}

function cambiarBloqueo(color, indice) {
  color.bloqueado = !color.bloqueado;
  mostrarTarjetas(indice);
}

function mostrarPaleta(reiniciarBloqueos = false) {
  const formatoSeleccionado = obtenerFormatoSeleccionado();
  const cantidadColores = Number(selectorCantidad.value);

  if (reiniciarBloqueos || coloresPaleta.length !== cantidadColores) {
    coloresPaleta = [];
  }

  for (let i = 0; i < cantidadColores; i++) {
    if (!coloresPaleta[i] || !coloresPaleta[i].bloqueado) {
      coloresPaleta[i] = {
        valor: generarColor(formatoSeleccionado),
        bloqueado: false,
      };
    }
  }

  mostrarTarjetas();
}

botonGenerar.addEventListener("click", function () {
  mostrarPaleta();
});
selectorCantidad.addEventListener("change", function () {
  mostrarPaleta(true);
});

document.querySelectorAll('input[name="formato-color"]').forEach(function (opcion) {
  opcion.addEventListener("change", function () {
    mostrarPaleta(true);
  });
});

mostrarPaleta(true);
