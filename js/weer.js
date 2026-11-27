const weerMelding = document.getElementById("weer-melding");
const weerLijst = document.getElementById("weer-lijst");
const weerSjabloon = document.getElementById("weer-sjabloon");

fetch("https://api.open-meteo.com/v1/forecast?latitude=51.22&longitude=4.40&current=temperature_2m,wind_speed_10m&timezone=Europe/Brussels")
    .then(response => {
        if (response.ok) {
            return response.json();
        } else {
            return Promise.reject(response.status);
        }
    })
    .then(data => {
        if (!data.current) {
            weerMelding.textContent = "Er zijn nu geen weergegevens. Kom later nog eens terug.";
            return;
        }

        weerMelding.textContent = "";

        const blok = weerSjabloon.content.cloneNode(true);
        blok.querySelector('[data-veld="temperatuur"]').textContent = data.current.temperature_2m + " " + data.current_units.temperature_2m;
        blok.querySelector('[data-veld="wind"]').textContent = data.current.wind_speed_10m + " " + data.current_units.wind_speed_10m;
        blok.querySelector('[data-veld="tijd"]').textContent = data.current.time.replace("T", " ");
        weerLijst.append(blok);
    })
    .catch(fout => {
        weerMelding.textContent = "Het weer kon niet worden geladen. Probeer het later opnieuw.";
        console.error("Fout bij het ophalen: " + fout);
    });
