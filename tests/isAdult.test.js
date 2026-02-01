var functions = require("../functions");
var isAdult = functions.isAdult;

describe("isAdult(age) - The Membership Checker", function () {
  // The boundary: exactly 18 should be an adult
  test("returns true for age 18 (boundary)", function () {
    expect(isAdult(18)).toBe(true);
  });

  // Clearly an adult
  test("returns true for age above 18", function () {
    expect(isAdult(25)).toBe(true);
  });

  test("returns true for a much older age", function () {
    expect(isAdult(65)).toBe(true);
  });

  // Just one year below the boundary
  test("returns false for age 17 (just below boundary)", function () {
    expect(isAdult(17)).toBe(false);
  });

  // Clearly not an adult
  test("returns false for a child age", function () {
    expect(isAdult(10)).toBe(false);
  });

  test("returns false for age 0", function () {
    expect(isAdult(0)).toBe(false);
  });

  // Negative age doesn't make sense, but should still return false
  test("returns false for a negative age", function () {
    expect(isAdult(-1)).toBe(false);
  });
});
