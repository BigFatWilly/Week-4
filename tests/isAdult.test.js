const { isAdult } = require("../functions");

describe("isAdult(age) - The Membership Checker", () => {
  test("returns true for age 18 (boundary)", () => {
    expect(isAdult(18)).toBe(true);
  });

  test("returns true for age above 18", () => {
    expect(isAdult(25)).toBe(true);
  });

  test("returns true for a much older age", () => {
    expect(isAdult(65)).toBe(true);
  });

  test("returns false for age 17 (just below boundary)", () => {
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
