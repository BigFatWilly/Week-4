// Task 1: The Simple Calculator
function multiply(a, b) {
  return a * b;
}

// Task 2: The String Formatter
function formatName(first, last) {
  const trimmedFirst = first.trim();
  const trimmedLast = last.trim();

  const capitalizedFirst =
    trimmedFirst.charAt(0).toUpperCase() + trimmedFirst.slice(1).toLowerCase();
  const capitalizedLast =
    trimmedLast.charAt(0).toUpperCase() + trimmedLast.slice(1).toLowerCase();

  return `${capitalizedLast}, ${capitalizedFirst}`;
}

// Task 3: The Membership Checker
function isAdult(age) {
  return age >= 18;
}

// Task 4: The List Filter
function getEvenNumbers(inputList) {
  return inputList.filter((num) => num % 2 === 0);
}

// Task 5: The Error Handler
function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

module.exports = { multiply, formatName, isAdult, getEvenNumbers, divide };
