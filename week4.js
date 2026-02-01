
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
  "Antonia Aguilar",
];

// Task 2
// Output all the names in the list people

for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
}

// Task 3
// Output only the longest name in the list people

let longestName = people[0];

for (let i = 1; i < people.length; i++) {
  if (people[i].length > longestName.length) {
    longestName = people[i];
  }
}

console.log("Longest name: " + longestName);

// Task 4
// Output all the names in alphabetical order.

let sorted = people.slice(); // make a copy so we don't change the original
sorted.sort();

for (let i = 0; i < sorted.length; i++) {
  console.log(sorted[i]);
}

// Task 5
// Output all the names in order from longest to shortest last name.
// NB! last name (not full name)

let sortedByLastName = people.slice(); // make a copy again

sortedByLastName.sort(function (a, b) {
  let lastNameA = a.split(" ")[1];
  let lastNameB = b.split(" ")[1];
  return lastNameB.length - lastNameA.length;
});

for (let i = 0; i < sortedByLastName.length; i++) {
  console.log(sortedByLastName[i]);
}

// Task 6
// Fix the following code

function f(ps) {
  var o = [];
  for (var i = 0; i < ps.length; i++)
    o.push({ firstName: ps[i].split(" ")[0], lastName: ps[i].split(" ")[1] });
  return o;
}

people = f(people);
console.log(people);
