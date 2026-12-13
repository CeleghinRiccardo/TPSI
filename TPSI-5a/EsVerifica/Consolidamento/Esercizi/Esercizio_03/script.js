// Esercizio 3: Traduttore
const parola = document.getElementById("parola");
const lingua = document.getElementById("lingua");
const btnTraduci = document.getElementById("traduci");
const traduzione = document.getElementById("traduzione");
const errore = document.getElementById("errore");


const dizionari = {
    en: {
        ciao: "hello",
        casa: "house",
        gatto: "cat",
        cane: "dog",
        libro: "book"
    },

    es: {
        ciao: "hola",
        casa: "casa",
        gatto: "gato",
        cane: "perro",
        libro: "libro"
    },

    fr: {
        ciao: "bonjour",
        casa: "maison",
        gatto: "chat",
        cane: "chien",
        libro: "livre"
    }

};

function traduci() {
    const parolaInserita = parola.value.toLowerCase();
    const linguaSelezionata = lingua.value;
    traduzione.textContent = "";
    errore.textContent = "";

    if(parolaInserita === "") {
        return;
    }

    if(lingua.value==="de"){
        errore.textContent = "Traduzione in tedesco non disponibile.";
    }

    if(dizionari[linguaSelezionata][parolaInserita]) {
        traduzione.textContent = dizionari[linguaSelezionata][parolaInserita];
    } else {
        errore.textContent = "Parola non trovata nel dizionario.";
    }
}

btnTraduci.addEventListener("click", traduci);
parola.addEventListener("input", traduci);
lingua.addEventListener("input", traduci);



