var functions = require("../functions");
var formatName = functions.formatName;

describe("formatName(first, last) - The String Formatter", function () {
  // Basic case: normal names
  test('formats a normal name as "Last, First"', function () {
    expect(formatName("John", "Smith")).toBe("Smith, John");
  });

  // Handles extra spaces around the name
  test("handles extra leading and trailing whitespace", function () {
    expect(formatName("  John  ", "  Smith  ")).toBe("Smith, John");
  });

  // Handles wrong casing and fixes it
  test("normalizes all-uppercase input", function () {
    expect(formatName("JOHN", "SMITH")).toBe("Smith, John");
  });

  test("normalizes all-lowercase input", function () {
    expect(formatName("john", "smith")).toBe("Smith, John");
  });

  test("normalizes mixed/random casing", function () {
    expect(formatName("sMiTh", "jOhN")).toBe("John, Smith");
  });

  // Handles both whitespace AND wrong casing at the same time
  test("handles whitespace and incorrect casing together", function () {
    expect(formatName("  jANe  ", "  dOE  ")).toBe("Doe, Jane");
  });

  // Edge case: single character names
  test("handles single-character names", function () {
    expect(formatName("a", "b")).toBe("B, A");
  });

  // Already correct input should stay the same
  test("preserves correct formatting when already proper case", function () {
    expect(formatName("Alice", "Wonder")).toBe("Wonder, Alice");
  });
});
