var functions = require("../functions");
var multiply = functions.multiply;

describe("multiply(a, b) - The Simple Calculator", function () {
  // Basic case: two positive numbers
  test("multiplies two positive integers", function () {
    expect(multiply(2, 3)).toBe(6);
  });

  test("multiplies larger positive integers", function () {
    expect(multiply(12, 15)).toBe(180);
  });

  // What happens when one of the numbers is 0?
  test("returns 0 when the first number is 0", function () {
    expect(multiply(0, 5)).toBe(0);
  });

  test("returns 0 when the second number is 0", function () {
    expect(multiply(7, 0)).toBe(0);
  });

  test("returns 0 when both numbers are 0", function () {
    expect(multiply(0, 0)).toBe(0);
  });

  // What happens with negative numbers?
  test("multiplies a positive and a negative number", function () {
    expect(multiply(3, -4)).toBe(-12);
  });

  test("multiplies a negative and a positive number", function () {
    expect(multiply(-5, 6)).toBe(-30);
  });

  test("multiplies two negative numbers to get a positive result", function () {
    expect(multiply(-3, -7)).toBe(21);
  });

  // Multiplying by 1 should return the same number
  test("multiplies by 1 (identity)", function () {
    expect(multiply(9, 1)).toBe(9);
    expect(multiply(1, 9)).toBe(9);
  });
});
