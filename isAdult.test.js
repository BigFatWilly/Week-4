const { isAdult } = require("./functions");

describe("isAdult(age) - The Membership Checker", () => {
  test("returns true for age exactly 18", () => {
    expect(isAdult(18)).toBe(true);
  });

  test("returns true for age above 18", () => {
    expect(isAdult(25)).toBe(true);
  });

  test("returns true for a very high age", () => {
    expect(isAdult(100)).toBe(true);
  });

  test("returns false for age 17 (just below threshold)", () => {
    expect(isAdult(17)).toBe(false);
  });

  test("returns false for a child age", () => {
    expect(isAdult(10)).toBe(false);
  });

  test("returns false for age 0", () => {
    expect(isAdult(0)).toBe(false);
  });

  test("returns false for a negative age", () => {
    expect(isAdult(-1)).toBe(false);
  });
});
