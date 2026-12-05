const cardsGame = require('./cardsGame');

describe('cardsGame', () => {
  it('README example: Steve wins 2 to 1', () => {
    expect(cardsGame(['A', '7', '8'], ['K', '5', '9'])).toBe('Steve wins 2 to 1');
  });
});