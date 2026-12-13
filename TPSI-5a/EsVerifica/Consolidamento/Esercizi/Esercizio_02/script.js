// Esercizio 2: Contatore
let valore = document.getElementById("valore");
const btnMeno10 = document.getElementById("meno10");
const btnMeno1 = document.getElementById("meno1");
const btnPiu1 = document.getElementById("piu1");
const btnPiu10 = document.getElementById("piu10");
const btnReset = document.getElementById("azzera");
const display = document.getElementById("display");
let valoreCorrente = 0;

function cambiaDi(n) {
    valoreCorrente += n;
    valore.value = valoreCorrente;
}

function reset() {
    valoreCorrente = 0;
    valore.textContent = valoreCorrente;
}

btnMeno10.addEventListener("click", () => cambiaDi(-10));
btnMeno1.addEventListener("click", () => cambiaDi(-1));
btnPiu1.addEventListener("click", () => cambiaDi(1));
btnPiu10.addEventListener("click", () => cambiaDi(10));
btnReset.addEventListener("click", reset);