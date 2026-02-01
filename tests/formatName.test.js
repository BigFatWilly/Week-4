const { formatName } = require("../functions");

describe('formatName(first, last) - The String Formatter', () => {
  test('formats a normal name as "Last, First"', () => {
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

  test("handles whitespace and incorrect casing together", () => {
    expect(formatName("  jANe  ", "  dOE  ")).toBe("Doe, Jane");
  });

  test("handles single-character names", () => {
    expect(formatName("a", "b")).toBe("B, A");
  });

  test("preserves correct formatting when already proper case", () => {
    expect(formatName("Alice", "Wonder")).toBe("Wonder, Alice");
  });
});
