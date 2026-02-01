const { getEvenNumbers } = require("../functions");

describe("getEvenNumbers(inputList) - The List Filter", () => {
  test("filters even numbers from a mixed list", () => {
    expect(getEvenNumbers([1, 2, 3, 4, 5, 6])).toEqual([2, 4, 6]);
  });

  test("returns an empty array when all numbers are odd", () => {
    expect(getEvenNumbers([1, 3, 5, 7])).toEqual([]);
  });

  test("returns all numbers when all are even", () => {
    expect(getEvenNumbers([2, 4, 6, 8])).toEqual([2, 4, 6, 8]);
  });

  test("returns an empty array for an empty input", () => {
    expect(getEvenNumbers([])).toEqual([]);
  });

  test("handles a list with zero (zero is even)", () => {
    expect(getEvenNumbers([0, 1, 2])).toEqual([0, 2]);
  });

  test("handles negative even numbers", () => {
    expect(getEvenNumbers([-4, -3, -2, -1, 0])).toEqual([-4, -2, 0]);
  });

  test("handles a single even number", () => {
    expect(getEvenNumbers([4])).toEqual([4]);
  });

  test("handles a single odd number", () => {
    expect(getEvenNumbers([3])).toEqual([]);
  });
});
