// ============================
// 1. Objects
// ============================
let student1 = {
  name: 'Karim',
  roll: 12345,
  year: '1st',
  courses: ['OS', 'DS', 'Algo'],
};
let student2 = {
  name: 'Rahim',
  roll: 6789,
  year: '2nd',
  courses: ['OS', 'DS', 'Algo'],
};
let student3 = {
  name: 'Rahim',
  roll: 4566,
  year: '3rd',
  courses: ['OS', 'DS', 'Algo'],
};

let objectsOutput = `
  <p>Student1 Name: <span class="blue">${student1.name}</span></p>
  <p>Student1 Courses: ${student1.courses.join(', ')}</p>
  <p>Student2 Name: ${student2.name}</p>
  <p>Student3 Roll: ${student3.roll}</p>
`;
document.getElementById('objects-output').innerHTML = objectsOutput;

// ============================
// 2. Class Example
// ============================
class GFG {
  constructor(A, B) {
    this.g = A;
    this.f = B;
  }
  print() {
    return `${this.g} | ${this.f}`;
  }
}
let gg = new GFG('JavaScript', 'Java');
document.getElementById('classes-output').innerHTML = `<p>${gg.print()}</p>`;

// ============================
// 3. Customer Class & User Input
// ============================
class Customer {
  constructor(customerId, customerName, profession, items) {
    this.customerId = customerId;
    this.customerName = customerName;
    this.profession = profession;
    this.items = items;
  }
  show() {
    return `
      Customer ID: <span class="orange">${this.customerId}</span><br>
      Customer Name: <span class="green">${this.customerName}</span><br>
      Profession: ${this.profession}<br>
      Items Purchased: ${this.items.join(', ')}
    `;
  }
}

let customerId = parseInt(prompt('Enter Customer ID'));
let customerName = prompt('Enter Customer Name');
let profession = prompt('Enter Profession');
let itemsCount = parseInt(prompt('How many items purchased?'));
let items = [];
for (let i = 0; i < itemsCount; i++) {
  items[i] = prompt(`Enter item ${i + 1} name`);
}
let customer1 = new Customer(customerId, customerName, profession, items);
document.getElementById('customer-output').innerHTML = customer1.show();

// ============================
// 4. Math Functions
// ============================
let mathOutput = `
  <p>sqrt(17) = ${Math.sqrt(17)}</p>
  <p>abs(-19) = ${Math.abs(-19)}</p>
  <p>pow(10,4) = ${Math.pow(10, 4)}</p>
  <p>floor(2.678) = ${Math.floor(2.678)}</p>
  <p>ceil(3.44) = ${Math.ceil(3.44)}</p>
  <p>round(4.778) = ${Math.round(4.778)}</p>
  <p>Random (1-8) = ${Math.floor(Math.random() * 8) + 1}</p>
`;
document.getElementById('math-output').innerHTML = mathOutput;

// ============================
// 5. Date Object
// ============================
let date = new Date();
let dateOutput = `
  <p>Current Date & Time: ${date}</p>
  <p>Year: ${date.getFullYear()}</p>
  <p>Month: ${date.getMonth() + 1}</p>
  <p>Day: ${date.getDay()} (0-Sun, 6-Sat)</p>
  <p>Date: ${date.getDate()}</p>
  <p>Hour: ${date.getHours()}</p>
  <p>Minutes: ${date.getMinutes()}</p>
  <p>User-defined Date: ${new Date('2015-03-25')}</p>
`;
document.getElementById('date-output').innerHTML = dateOutput;

// ============================
// 6. Arrays
// ============================
let names = ['John', 'David', 'Shaun', 'Tom'];
names.pop();
names.push('Test');
names.shift();
names.unshift('You');
names.splice(2, 0, 'ZXC', 'DXF');
names.splice(0, 1);
let slicedNames = names.slice(1, 4);
let numbers = [67, 98, 23].sort((a, b) => a - b);

let arrayOutput = `
  <p>Modified Names: ${names.join(', ')}</p>
  <p>Sliced Names: ${slicedNames.join(', ')}</p>
  <p>Sorted Numbers: ${numbers.join(', ')}</p>
`;
document.getElementById('array-output').innerHTML = arrayOutput;

// ============================
// 7. Highest Score Function
// ============================
function highestScore(scores) {
  let high = scores[0];
  for (let i = 0; i < scores.length; i++) {
    if (high < scores[i]) high = scores[i];
  }
  return high;
}
let scoresArray = [34, 12, 78];
document.getElementById(
  'highest-score-output'
).innerHTML = `<p>Highest Score: ${highestScore(scoresArray)}</p>`;

// ============================
// 8. 2D Array
// ============================
let studentInfo = [
  [1, 'A'],
  [2, 'B'],
  [3, 'C'],
];
let table2D = "<table border='1' cellpadding='5'>";
for (let i = 0; i < studentInfo.length; i++) {
  table2D += '<tr>';
  for (let j = 0; j < studentInfo[i].length; j++) {
    table2D += `<td>${studentInfo[i][j]}</td>`;
  }
  table2D += '</tr>';
}
table2D += '</table>';
document.getElementById('2darray-output').innerHTML = table2D;

// ============================
// 9. User Input Array
// ============================
let myList = new Array(3);
for (let i = 0; i < myList.length; i++) {
  myList[i] = prompt(`Enter value for index ${i}`);
}
document.getElementById(
  'array-output'
).innerHTML += `<p>User Input Array: ${myList.join(', ')}</p>`;
