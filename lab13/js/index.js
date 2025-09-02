const para = document.getElementById('paraId');
const output = document.getElementById('output');
const toggleBtn = document.getElementById('toggleBtn');
const colorBtn = document.getElementById('colorBtn');
const resetBtn = document.getElementById('resetBtn');

toggleBtn.addEventListener('click', () => {
  para.classList.toggle('para-style');
});

colorBtn.addEventListener('click', () => {
  const colors = ['red', 'blue', 'green', 'orange', 'purple', 'pink'];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  para.style.color = randomColor;
});

resetBtn.addEventListener('click', () => {
  para.classList.remove('para-style');
  para.style.color = '';
});

const display = () => '<br/>Hello from arrow function!';
output.innerHTML += display();

const names = ['Asd', 'jgio', 'dhuj'];
names.forEach(name => {
  output.innerHTML += `<br/>Array value: ${name}`;
});

let person = {
  id: 1,
  name: 'Rima Khan',
  profession: 'Student',
};
for (let key in person) {
  output.innerHTML += `<br/>${key}: ${person[key]}`;
}

const add = (a, b) => a + b;
output.innerHTML += `<br/>Add 5 + 3 = ${add(5, 3)}`;
