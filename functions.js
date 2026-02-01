// --- The Simple Calculator ---
function multiply(a, b) {
  return a * b;
}

// --- The String Formatter ---
function formatName(first, last) {
  // Step 1: Remove extra spaces from both sides
  var cleanFirst = first.trim();
  var cleanLast = last.trim();

  // Step 2: Make the first name start with a capital letter
  var firstLetter = cleanFirst.charAt(0).toUpperCase();
  var restOfFirst = cleanFirst.slice(1).toLowerCase();
  var fixedFirst = firstLetter + restOfFirst;

  // Step 3: Make the last name start with a capital letter
  var firstLetterLast = cleanLast.charAt(0).toUpperCase();
  var restOfLast = cleanLast.slice(1).toLowerCase();
  var fixedLast = firstLetterLast + restOfLast;

  // Step 4: Put it together as "Last, First"
  return fixedLast + ", " + fixedFirst;
}

// --- The Membership Checker ---
function isAdult(age) {
  if (age >= 18) {
    return true;
  } else {
    return false;
  }
}

// --- The List Filter ---
function getEvenNumbers(inputList) {
  var result = [];

  for (var i = 0; i < inputList.length; i++) {
    // A number is even if dividing by 2 leaves no remainder
    if (inputList[i] % 2 === 0) {
      result.push(inputList[i]);
    }
  }

  return result;
}

// --- The Error Handler ---
function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

module.exports = { multiply, formatName, isAdult, getEvenNumbers, divide };
