const html = document.documentElement;
const knop = document.getElementById("modus-knop");
const knopTekst = document.getElementById("modus-tekst");

// zet de pagina in de donkere of lichte stand en pas de verborgen tekst van de knop aan
function zetModus(donker) {
    html.classList.toggle("dark", donker);
    if (knopTekst) {
        knopTekst.textContent = donker ? "Lichte modus" : "Donkere modus";
    }
}

// begin met de bewaarde keuze, of anders met de keuze van het toestel
const bewaard = localStorage.getItem("modus");
const toestelIsDonker = window.matchMedia("(prefers-color-scheme: dark)").matches;
zetModus(bewaard ? bewaard === "donker" : toestelIsDonker);

// de knop wisselt en bewaart de keuze
if (knop) {
    knop.addEventListener("click", () => {
        const donker = !html.classList.contains("dark");
        zetModus(donker);
        localStorage.setItem("modus", donker ? "donker" : "licht");
    });
}
