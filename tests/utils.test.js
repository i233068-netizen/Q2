const { add } = require('../src/utils');

test('adds two numbers correctly', () => {
  expect(add(2, 3)).toBe(5);
});

test('throws error when inputs are not numbers', () => {
  expect(() => add(2, 'x')).toThrow('Inputs must be numbers');
});
