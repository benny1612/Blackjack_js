// בונה חבילת קלפים
export function build_standard_deck() {
    const ranks = { "2": 2, "3": 3, "4": 4, "5": 5, "6": 6, "7": 7, "8": 8, "9": 9, "10": 10, "J": 10, "Q": 10, "K": 10, "A": 1 };
    const suits = ["H", "C", "D", "S"];

    const deck = [];

    for (const rank in ranks) {
        for (const suit of suits) {
            deck.push({ rank, suit });
        }
    }
    return deck;
}

// מערבב חבילת קלפים
export function shuffle_by_suit(deck, swaps = 5000) {

    for (let c = 0; c < swaps; c++) {

        let i = Math.floor(Math.random() * deck.length);
        let j = Math.floor(Math.random() * deck.length);

        if (i === j) continue;

        const suit = deck[i].suit;

        if (suit === "H" && j % 5 !== 0) continue;
        if (suit === "C" && j % 3 !== 0) continue;
        if (suit === "D" && j % 2 !== 0) continue;
        if (suit === "S" && j % 7 !== 0) continue;

        let temp = deck[i];
        deck[i] = deck[j];
        deck[j] = temp;
    }

    return deck;
}

let deck = build_standard_deck();
console.log(shuffle_by_suit(deck));
