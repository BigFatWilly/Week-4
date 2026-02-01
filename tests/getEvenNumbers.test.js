var functions = require("../functions");
var getEvenNumbers = functions.getEvenNumbers;

describe("getEvenNumbers(inputList) - The List Filter", function () {
  // Basic case: mix of odd and even
  test("filters even numbers from a mixed list", function () {
    expect(getEvenNumbers([1, 2, 3, 4, 5, 6])).toEqual([2, 4, 6]);
  });

  // No even numbers at all
  test("returns an empty array when all numbers are odd", function () {
    expect(getEvenNumbers([1, 3, 5, 7])).toEqual([]);
  });

  // All even numbers
  test("returns all numbers when all are even", function () {
    expect(getEvenNumbers([2, 4, 6, 8])).toEqual([2, 4, 6, 8]);
  });

  // Empty input
  test("returns an empty array for an empty input", function () {
    expect(getEvenNumbers([])).toEqual([]);
  });

  // Zero is an even number
  test("handles a list with zero (zero is even)", function () {
    expect(getEvenNumbers([0, 1, 2])).toEqual([0, 2]);
  });

  // Negative even numbers should also be included
  test("handles negative even numbers", function () {
    expect(getEvenNumbers([-4, -3, -2, -1, 0])).toEqual([-4, -2, 0]);
  });

  // Single element lists
  test("handles a single even number", function () {
    expect(getEvenNumbers([4])).toEqual([4]);
  });

  test("handles a single odd number", function () {
    expect(getEvenNumbers([3])).toEqual([]);
  });
});
