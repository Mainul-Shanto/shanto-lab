// ===== Variables & Types =====
var a = 10;
var a = 12;
document.getElementById("variables-output").innerHTML += `<p>Value of a: <span class="red">${a}</span></p>`;

let b = 100;
let c = "Meawrer";
let v = 23.566;

document.getElementById("variables-output").innerHTML += `
<p>Type of b: ${typeof(b)}</p>
<p>Type of c: ${typeof(c)}</p>
<p>Type of v: ${typeof(v)}</p>
`;

// ===== Type Casting =====
let s = b.toString();
document.getElementById("typecasting-output").innerHTML += `<p>b as string: ${s}</p>`;

let x = parseFloat("100.03");
let y = 12.676;

document.getElementById("typecasting-output").innerHTML += `
<p>Type of x after parseFloat: ${typeof(x)}</p>
<p>Number("ASDDDF"): ${Number("ASDDDF")}</p>
<p>Number("175646.99"): ${Number("175646.99")}</p>
<p>y.toFixed(3): ${y.toFixed(3)}</p>
<p>y.toPrecision(5): ${y.toPrecision(5)}</p>
`;

// ===== User Input =====
let studFirstName = prompt("Enter your First Name");
let studLastName = prompt("Enter your Last Name");

document.getElementById("userinput-output").innerHTML = `
<p class="red">Student Name: ${studFirstName} ${studLastName}</p>
`;

// ===== Relational & Logical Operators =====
let firstNumber = 100;
let secondNumber = 50;
let thirdNumber = 40;

document.getElementById("operators-output").innerHTML = `
<p>firstNumber > secondNumber: ${firstNumber > secondNumber}</p>
<p>firstNumber >= secondNumber: ${firstNumber >= secondNumber}</p>
<p>firstNumber < secondNumber: ${firstNumber < secondNumber}</p>
<p>firstNumber == secondNumber: ${firstNumber == secondNumber}</p>
<p>firstNumber === "100": ${firstNumber === "100"}</p>
<p>Logical AND: ${firstNumber > secondNumber && firstNumber > thirdNumber}</p>
<p>Logical OR: ${firstNumber > secondNumber || firstNumber > thirdNumber}</p>
<p>Logical NOT: ${!true}</p>
`;

// ===== Conditional Statements =====
let digit = Number(prompt("Enter any number"));

let conditionalText = "";
if(digit <= 100) conditionalText += "<p>< 100</p>";
else if(digit > 100 && digit <= 200) conditionalText += "<p>> 100 & <= 200</p>";
else if(digit > 200 && digit <= 300) conditionalText += "<p>> 200 & <= 300</p>";
else conditionalText += "<p>Invalid</p>";

// Ternary Operator
conditionalText += digit > 0 ? "<p class='green'>Positive</p>" : "<p class='red'>Negative</p>";

// Switch grading
let t = parseInt(digit / 10);
switch(t){
    case 10:
    case 9:
    case 8: conditionalText += "<p>Grade: A+</p>"; break;
    case 7: conditionalText += "<p>Grade: A</p>"; break;
    case 6: conditionalText += "<p>Grade: B</p>"; break;
    default: conditionalText += "<p>Invalid Grade</p>";
}

document.getElementById("conditional-output").innerHTML = conditionalText;

// ===== Loops =====
let loopsText = "<h3>For Loop</h3>";
for(let i = 0; i < 5; i++) loopsText += `<p>${i}</p>`;

loopsText += "<h3>While Loop</h3>";
let i = 1;
while(i <= 5){ loopsText += `<p>${i}</p>`; i++; }

loopsText += "<h3>Do-While Loop</h3>";
i = 1;
do{ loopsText += `<p>${i}</p>`; i++; } while(i <= 5);

loopsText += "<h3>Break Example</h3>";
for(let i = 0; i < 5; i++){ if(i==2) break; loopsText += `<p>${i}</p>`; }

loopsText += "<h3>Continue Example<h3>";
