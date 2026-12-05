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

  it('tied cards award no points to either player', () => {
    expect(cardsGame(['A', '2', '2'], ['A', '3', '4'])).toBe('Josh wins 2 to 0');
  });

  it('ranks cards lowest to highest: 2,3,...,9,T,J,Q,K,A', () => {
    const steve = ['2', '3', 'T', 'J', 'Q', 'K', 'A'];
    const josh = ['3', '4', '9', 'T', 'J', 'Q', 'K'];
    expect(cardsGame(steve, josh)).toBe('Steve wins 5 to 2');
  });
});