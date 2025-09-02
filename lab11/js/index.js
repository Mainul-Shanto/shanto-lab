// Utility function for printing
function print(message) {
  document.getElementById('output').innerHTML += `<p>${message}</p>`;
}

// =====================
// Objects
// =====================
var student1 = {
  name: 'Rima',
  roll: 12345,
  year: '1st',
  courses: ['Operating System', 'Data Structure', 'Algorithm'],
};

print(
  `Student1: ${student1.name} | ${student1.roll} | ${
    student1.year
  } | Courses: ${student1.courses.join(', ')}`
);

// Constructor function for multiple students
function Student(name, roll, year, courses) {
  this.name = name;
  this.roll = roll;
  this.year = year;
  this.courses = courses;

  this.display = function () {
    print(
      `${this.name} | ${this.roll} | ${
        this.year
      } | Courses: ${this.courses.join(', ')}`
    );
  };
}

var student2 = new Student('ASD', 123, '2nd', ['OS', 'DS', 'Algorithm']);
student2.display();

// =====================
// DOM Manipulation
// =====================
const header1 = document.getElementById('header1');
print(`Header1 Text: ${header1.innerText}`);

// Change header1 content dynamically
document.getElementById('changeTextBtn').addEventListener('click', () => {
  header1.innerHTML =
    "<span class='highlight'>Hello, this text is updated!</span>";
});

// Access elements by tag, class, and querySelector
const h3Tags = document.getElementsByTagName('h3');
print(`First H3 Tag: ${h3Tags[0].innerText}`);

const classHeader2 = document.getElementsByClassName('header2')[0];
print(`Class header2: ${classHeader2.innerText}`);

const queryHeader3 = document.querySelectorAll('.header3');
print(`Second header3: ${queryHeader3[1].innerText}`);

// Change innerHTML of link inside div
document.querySelector('.my-div a').innerHTML = 'New Contact';

// =====================
// Highlight Courses Button
// =====================
document.getElementById('highlightCoursesBtn').addEventListener('click', () => {
  student1.courses.forEach(course => {
    print(`<span class='highlight'>${course}</span>`);
  });
});
