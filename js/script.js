let spielDeck = [];

window.addEventListener("DOMContentLoaded", startSpiel);

function startSpiel() {

    if (typeof deck === "undefined") {
        console.error("Deck fehlt!");
        return;
    }

    spielDeck = [...deck];
    mischen();

    document.getElementById("karteAnzeige").innerHTML =
        "<div class='hint'>🎴 Bereit zum Ziehen</div>";
}

function mischen() {
    for (let i = spielDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [spielDeck[i], spielDeck[j]] = [spielDeck[j], spielDeck[i]];
    }
}

function zieheKarte() {

    if (spielDeck.length === 0) {
        document.getElementById("karteAnzeige").innerHTML =
            "Keine Karten mehr!";
        return;
    }

    const karte = spielDeck.pop();

    document.getElementById("karteAnzeige").innerHTML = `
        <div class="card ${karte.color}">

            <div class="top">
                <span>${karte.wert}</span>
                <span>${karte.symbol}</span>
            </div>

            <div class="center">
                ${karte.symbol}
            </div>

            <div class="bottom">
                <span>${karte.symbol}</span>
                <span>${karte.wert}</span>
            </div>

            <p class="task">${karte.aufgabe}</p>

        </div>
    `;
}