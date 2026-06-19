const deck = [];

const farben = [
    { name: "Herz", symbol: "♥", color: "red" },
    { name: "Karo", symbol: "♦", color: "red" },
    { name: "Pik", symbol: "♠", color: "black" },
    { name: "Kreuz", symbol: "♣", color: "black" }
];

const werte = ["7", "8", "9", "10", "Bube", "Dame", "König", "Ass"];

const aufgabenMap = {
    "7": "7er-Spiel!",
    "8": "Neue Regel!",
    "9": "Links & Rechts trinken!",
    "10": "10 Schlücke verteilen!",
    "Bube": "Drink-Buddy!",
    "Dame": "Question Master!",
    "König": "Kategorie!",
    "Ass": "Daumenspiel!"
};

for (let f of farben) {
    for (let w of werte) {
        deck.push({
            farbe: f.name,
            symbol: f.symbol,
            color: f.color,
            wert: w,
            aufgabe: aufgabenMap[w]
        });
    }
}