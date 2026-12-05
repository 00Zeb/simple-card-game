const cardsGame = require('./cardsGame');

describe('cardsGame', () => {
  it('README example: Steve wins 2 to 1', () => {
    expect(cardsGame(['A', '7', '8'], ['K', '5', '9'])).toBe('Steve wins 2 to 1');
  });

  it('Josh wins every round', () => {
    expect(cardsGame(['2', '3', '4'], ['A', 'K', 'Q'])).toBe('Josh wins 3 to 0');
  });

  it('all rounds tie -> "Tie"', () => {
    expect(cardsGame(['7', '7', '7'], ['7', '7', '7'])).toBe('Tie');
  });

  it('empty decks -> "Tie"', () => {
    expect(cardsGame([], [])).toBe('Tie');
  });
});