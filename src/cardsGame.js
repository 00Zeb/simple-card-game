const RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', 'T', 'J', 'Q', 'K', 'A'];

function cardsGame(steveDeck, joshDeck) {
  let steve = 0;
  let josh = 0;
  for (let i = 0; i < steveDeck.length; i++) {
    const s = RANKS.indexOf(steveDeck[i]);
    const j = RANKS.indexOf(joshDeck[i]);
    if (s > j) steve++;
    else if (j > s) josh++;
  }
  if (steve > josh) return `Steve wins ${steve} to ${josh}`;
  if (josh > steve) return `Josh wins ${josh} to ${steve}`;
  return 'Tie';
}

module.exports = cardsGame;