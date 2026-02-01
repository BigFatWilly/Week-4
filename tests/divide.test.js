const { divide } = require("../functions");

describe("divide(a, b) - The Error Handler", () => {
  test("divides two positive integers", () => {
    expect(divide(10, 2)).toBe(5);
  });

  test("divides and returns a decimal result", () => {
    expect(divide(7, 2)).toBe(3.5);
  });

  test("divides a negative by a positive", () => {
    expect(divide(-10, 2)).toBe(-5);
  });

  test("divides a positive by a negative", () => {
    expect(divide(10, -2)).toBe(-5);
  });

  test("divides two negatives to get a positive", () => {
    expect(divide(-10, -2)).toBe(5);
  });

  test("returns 0 when dividing 0 by a number", () => {
    expect(divide(0, 5)).toBe(0);
  });

  test("throws an error when dividing by zero", () => {
    expect(() => divide(10, 0)).toThrow("Cannot divide by zero");
  });

  test("throws an error when dividing 0 by 0", () => {
    expect(() => divide(0, 0)).toThrow("Cannot divide by zero");
  });

  test("throws an error when dividing a negative number by zero", () => {
    expect(() => divide(-5, 0)).toThrow("Cannot divide by zero");
  });
});
