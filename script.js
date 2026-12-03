// Base de datos de fortunas y bebidas tomadas del tríptico
const oraculosDeMochi = [
    {
        frase: "Una chispa de creatividad iluminará tu próximo proyecto cuando menos lo esperes.",
        bebida: "Elixir del Hurón Mago"
    },
    {
        frase: "Hoy la paciencia será tu mejor hechizo; lo que buscas ya viene en camino.",
        bebida: "Poción de Enredadera Esmeralda"
    },
    {
        frase: "Un encuentro inesperado traerá alegría dulce a tu semana.",
        bebida: "Elixir de Rubí Carmesí"
    },
    {
        frase: "Confía en tu intuición: tienes la magia necesaria para resolver ese acertijo.",
        bebida: "Caldero de Cacao Oscuro"
    },
    {
        frase: "Es momento de hacer una pausa y recargar tu energía mágica.",
        bebida: "Hechizo de Sueño Profundo"
    },
    {
        frase: "Atrévete a probar un camino distinto hoy; la fortuna favorece a los curiosos.",
        bebida: "Néctar del Sol Frutal"
    },
    {
        frase: "La aventura requiere buena energía: lleva contigo algo especial.",
        bebida: "Frasco del Hurón Flotante"
    },
    {
        frase: "Un paso firme y cálido te llevará justo a donde necesitas estar.",
        bebida: "Brebaje del Viajero Té Negro"
    }
];

function iniciarAlquimiaDulce() {
    // 1. Cambio de pestañas (Galleta del Destino / Menú)
    const botonesPestana = document.querySelectorAll("[data-pestana]");
    const pestanaOraculo = document.getElementById("pestana-oraculo");
    const pestanaMenu = document.getElementById("pestana-menu");

    function mostrarPestana(nombre) {
        const esOraculo = nombre === "oraculo";

        if (pestanaOraculo) {
            pestanaOraculo.style.display = esOraculo ? "block" : "none";
            pestanaOraculo.classList.toggle("activa", esOraculo);
        }

        if (pestanaMenu) {
            pestanaMenu.style.display = esOraculo ? "none" : "block";
            pestanaMenu.classList.toggle("activa", !esOraculo);
        }

        botonesPestana.forEach((boton) => {
            const activa = boton.dataset.pestana === nombre;
            boton.classList.toggle("activa", activa);
            if (boton.getAttribute("role") === "tab") {
                boton.setAttribute("aria-selected", activa ? "true" : "false");
            }
        });
    }

    // Estado inicial: mostrar oráculo y ocultar menú
    mostrarPestana("oraculo");

    botonesPestana.forEach((boton) => {
        boton.addEventListener("click", function (e) {
            e.preventDefault();
            mostrarPestana(this.dataset.pestana);
        });
    });

    // 2. Galleta del Destino
    const galletaBtn = document.getElementById("galleta-btn");
    const galletaIcono = document.getElementById("galleta-icono");
    const instruccionTexto = document.getElementById("instruccion-texto");
    const resultadoPergamino = document.getElementById("resultado-pergamino");
    const fraseTexto = document.getElementById("frase-texto");
    const bebidaTexto = document.getElementById("bebida-texto");
    const btnNueva = document.getElementById("btn-nueva");

    let galletaAbierta = false;

    if (galletaBtn) {
        galletaBtn.addEventListener("click", function () {
            if (galletaAbierta) return;

            const indice = Math.floor(Math.random() * oraculosDeMochi.length);
            const elegido = oraculosDeMochi[indice];

            if (galletaIcono) galletaIcono.textContent = "✨📜✨";
            if (instruccionTexto) instruccionTexto.textContent = "¡Mochi ha revelado tu fortuna!";
            if (fraseTexto) fraseTexto.textContent = `"${elegido.frase}"`;
            if (bebidaTexto) bebidaTexto.textContent = elegido.bebida;

            if (resultadoPergamino) {
                resultadoPergamino.classList.remove("oculto");
                resultadoPergamino.style.display = "block";
            }

            galletaAbierta = true;
        });
    }

    if (btnNueva) {
        btnNueva.addEventListener("click", function () {
            galletaAbierta = false;
            if (galletaIcono) galletaIcono.textContent = "🥠";
            if (instruccionTexto) instruccionTexto.textContent = "Toca la galleta para revelar tu suerte";
            if (resultadoPergamino) {
                resultadoPergamino.classList.add("oculto");
                resultadoPergamino.style.display = "none";
            }
        });
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarAlquimiaDulce);
} else {
    iniciarAlquimiaDulce();
}