var functions = require("../functions");
var divide = functions.divide;

describe("divide(a, b) - The Error Handler", function () {
  // Normal division
  test("divides two positive integers", function () {
    expect(divide(10, 2)).toBe(5);
  });

  test("divides and returns a decimal result", function () {
    expect(divide(7, 2)).toBe(3.5);
  });

  // Negative number division
  test("divides a negative by a positive", function () {
    expect(divide(-10, 2)).toBe(-5);
  });

  test("divides a positive by a negative", function () {
    expect(divide(10, -2)).toBe(-5);
  });

  test("divides two negatives to get a positive", function () {
    expect(divide(-10, -2)).toBe(5);
  });

  // Zero divided by something is fine
  test("returns 0 when dividing 0 by a number", function () {
    expect(divide(0, 5)).toBe(0);
  });

  // Dividing by zero is a math crime! These should throw errors.
  // We wrap the call in function() so Jest can catch the error
  test("throws an error when dividing by zero", function () {
    expect(function () {
      divide(10, 0);
    }).toThrow("Cannot divide by zero");
  });

  test("throws an error when dividing 0 by 0", function () {
    expect(function () {
      divide(0, 0);
    }).toThrow("Cannot divide by zero");
  });

  test("throws an error when dividing a negative number by zero", function () {
    expect(function () {
      divide(-5, 0);
    }).toThrow("Cannot divide by zero");
  });
});
