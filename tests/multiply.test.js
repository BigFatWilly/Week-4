const { multiply } = require("../functions");

describe("multiply(a, b) - The Simple Calculator", () => {
  test("multiplies two positive integers", () => {
    expect(multiply(2, 3)).toBe(6);
  });

  test("multiplies larger positive integers", () => {
    expect(multiply(12, 15)).toBe(180);
  });

  test("returns 0 when the first number is 0", () => {
    expect(multiply(0, 5)).toBe(0);
  });

  test("returns 0 when the second number is 0", () => {
    expect(multiply(7, 0)).toBe(0);
  });

  test("returns 0 when both numbers are 0", () => {
    expect(multiply(0, 0)).toBe(0);
  });

  test("multiplies a positive and a negative number", () => {
    expect(multiply(3, -4)).toBe(-12);
  });

  test("multiplies a negative and a positive number", () => {
    expect(multiply(-5, 6)).toBe(-30);
  });

  test("multiplies two negative numbers to get a positive result", () => {
    expect(multiply(-3, -7)).toBe(21);
  });

  test("multiplies by 1 (identity)", () => {
    expect(multiply(9, 1)).toBe(9);
    expect(multiply(1, 9)).toBe(9);
  });
});
