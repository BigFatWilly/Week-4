const { formatName } = require("./functions");

describe('formatName(first, last) - The String Formatter', () => {
  test('formats a normal first and last name as "Last, First"', () => {
    expect(formatName("John", "Smith")).toBe("Smith, John");
  });

  test("handles extra leading and trailing whitespace", () => {
    expect(formatName("  John  ", "  Smith  ")).toBe("Smith, John");
  });

  test("normalizes all-uppercase input", () => {
    expect(formatName("JOHN", "SMITH")).toBe("Smith, John");
  });

  test("normalizes all-lowercase input", () => {
    expect(formatName("john", "smith")).toBe("Smith, John");
  });

  test("normalizes mixed/random casing", () => {
    expect(formatName("sMiTh", "jOhN")).toBe("John, Smith");
  });

  test("handles whitespace combined with incorrect casing", () => {
    expect(formatName("  jANe  ", "  dOE  ")).toBe("Doe, Jane");
  });

  test("handles single-character names", () => {
    expect(formatName("A", "B")).toBe("B, A");
  });
});
