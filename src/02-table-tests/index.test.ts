import { simpleCalculator, Action } from './index';

const testCases = [
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 2, b: 2, action: Action.Add, expected: 4 },
  { a: 3, b: 2, action: Action.Add, expected: 5 },
  { a: 5, b: 3, action: Action.Subtract, expected: 2 },
  { a: 8, b: 3, action: Action.Subtract, expected: 5 },
  { a: 10, b: 6, action: Action.Subtract, expected: 4 },
  { a: 4, b: 3, action: Action.Multiply, expected: 12 },
  { a: 4, b: 4, action: Action.Multiply, expected: 16 },
  { a: 7, b: 3, action: Action.Multiply, expected: 21 },
  { a: 10, b: 2, action: Action.Divide, expected: 5 },
  { a: 15, b: 3, action: Action.Divide, expected: 5 },
  { a: 8, b: 2, action: Action.Divide, expected: 4 },
  { a: 2, b: 3, action: Action.Exponentiate, expected: 8 },
  { a: 4, b: 2, action: Action.Exponentiate, expected: 16 },
];

describe('simpleCalculator', () => {
  test.each(testCases)(
    'calculates $a $action $b = $expected',
    ({ a, b, action, expected }) => {
      const result = simpleCalculator({ a, b, action });
      expect(result).toBe(expected);
    },
  );
  test('returns null for invalid action', () => {
    const result = simpleCalculator({ a: 2, b: 3, action: 'invalid' });
    expect(result).toBeNull();
  });

  test('returns null for invalid arguments', () => {
    const invalidInputs = [
      { a: '2', b: 3, action: Action.Add },
      { a: 2, b: '3', action: Action.Add },
      { a: null, b: 3, action: Action.Add },
      { a: 2, b: undefined, action: Action.Multiply },
    ];

    invalidInputs.forEach((input) => {
      const result = simpleCalculator(input);
      expect(result).toBeNull();
    });
  });
});
