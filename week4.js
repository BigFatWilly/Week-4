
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
let longestName = people[0];
for (let i = 1; i < people.length; i++) {
  if (people[i].length > longestName.length) {
    longestName = people[i];
  }
}
console.log("\nLongest name:", longestName);

// Task 4
// Output all the names in alphabetical order.
let sortedNames = people.slice();
sortedNames.sort();
console.log("\nNames in alphabetical order:");
for (let i = 0; i < sortedNames.length; i++) {
  console.log(sortedNames[i]);
}

// Task 5
// Output all the names in order from longest to shortest last name.
// NB! last name (not full name)
let sortedByLastName = people.slice();
sortedByLastName.sort(function(a, b) {
  let lastNameA = a.split(" ")[1];
  let lastNameB = b.split(" ")[1];
  return lastNameB.length - lastNameA.length;
});
console.log("\nNames sorted by last name length:");
for (let i = 0; i < sortedByLastName.length; i++) {
  console.log(sortedByLastName[i]);
}

// Task 6
// Fix the following code

function formatPeople(peopleList) {
  let result = [];
  for (let i = 0; i < peopleList.length; i++) {
    result.push({ firstName: peopleList[i].split(" ")[0], lastName: peopleList[i].split(" ")[1] });
  }
  return result;
}

let formattedPeople = formatPeople(people);
console.log("\nFormatted people:");
console.log(formattedPeople);
