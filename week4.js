
// Task: Example (demonstrating how to complete a task)
// Create a function that returns the circumference of a circle given the radius
function calculateCircumference(radius) {
  return 2 * Math.PI * radius;
}

// Task 1
// Create a list (array) "people" and populate it with the names from https://github.com/MM-203/misc/blob/main/text/names.txt
let people = [
  "Benedict Thompson",
  "Lennon Kline",
  "Trinity Cox",
  "Angela Willis",
  "Oliwia Walter",
  "Halle Orozco",
  "Gregory Carrillo",
  "Leyla Dalton",
  "Roosevelt Harrington",
  "Antonia Aguilar"
];

// Task 2
// Output all the names in the list people
console.log("All names:");
people.forEach(name => console.log(name));

// Task 3
// Output only the longest name in the list people
const longestName = people.reduce((longest, current) =>
  current.length > longest.length ? current : longest
);
console.log("\nLongest name:", longestName);

// Task 4
// Output all the names in alphabetical order.
const alphabeticalNames = [...people].sort();
console.log("\nNames in alphabetical order:");
alphabeticalNames.forEach(name => console.log(name));

// Task 5
// Output all the names in order from longest to shortest last name.
// NB! last name (not full name)
const sortedByLastNameLength = [...people].sort((a, b) => {
  const lastNameA = a.split(" ")[1];
  const lastNameB = b.split(" ")[1];
  return lastNameB.length - lastNameA.length;
});
console.log("\nNames sorted by last name length (longest to shortest):");
sortedByLastNameLength.forEach(name => console.log(name));

// Task 6
// Fix the following code

function formatPeople(peopleArray) {
  const output = [];
  for (let i = 0; i < peopleArray.length; i++) {
    output.push({ firstName: peopleArray[i].split(" ")[0], lastName: peopleArray[i].split(" ")[1] });
  }
  return output;
}

const formattedPeople = formatPeople(people);
console.log("\nFormatted people objects:");
console.log(formattedPeople);
