
// Task: Example (demonstrating how to complete a task)
// Create a function that returns the circumference of a circle given the radius
function calculateCircumference(radius) {
  return 2 * Math.PI * radius;
}

// Task 1
// Create a list (array) "people" and populate it with the names from https://github.com/MM-203/misc/blob/main/text/names.txt


// Task 2
// Output all the names in the list people


// Task 3
// Output only the longest name in the list people


// Task 4
// Output all the names in alphabetical order.


// Task 5
// Output all the names in order from longest to shortest last name.
// NB! last name (not full name)


// Task 6
// Fix the following code

function f(ps) {
  var o = [];
  for (var i = 0; i < 10; i++) 
    o.push({ firstName: ps[i].split(" ")[0], lastName: ps[i].split(" ")[1] });
  return o;
}

people = f(people);
console.log(people);
