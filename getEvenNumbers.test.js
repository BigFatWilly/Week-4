const { getEvenNumbers } = require("./functions");

describe("getEvenNumbers(inputList) - The List Filter", () => {
  test("returns only even numbers from a mixed list", () => {
    expect(getEvenNumbers([1, 2, 3, 4, 5, 6])).toEqual([2, 4, 6]);
  });

  test("returns an empty array when no even numbers exist", () => {
    expect(getEvenNumbers([1, 3, 5, 7])).toEqual([]);
  });

  test("returns all numbers when every number is even", () => {
    expect(getEvenNumbers([2, 4, 6, 8])).toEqual([2, 4, 6, 8]);
  });

  test("returns an empty array for an empty input", () => {
    expect(getEvenNumbers([])).toEqual([]);
  });

  test("handles negative even numbers", () => {
    expect(getEvenNumbers([-4, -3, -2, -1, 0])).toEqual([-4, -2, 0]);
  });

  test("treats zero as even", () => {
    expect(getEvenNumbers([0])).toEqual([0]);
  });

  test("handles a single even number", () => {
    expect(getEvenNumbers([42])).toEqual([42]);
  });

  test("handles a single odd number", () => {
    expect(getEvenNumbers([7])).toEqual([]);
  });
});
