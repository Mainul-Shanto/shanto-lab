// Welcome alert
alert('Welcome to JavaScript Lab Example!');

// Variables & Arithmetic
var x = 23,
  y = 12;
document.getElementById('sumXY').innerText = 'Sum of x and y: ' + (x + y);
document.getElementById('hiMessage').innerText = 'Hi! From first JS.';

let a = 10,
  b = 20;
document.getElementById('arithmetic').innerText =
  'Arithmetic (a + b): ' + (a + b);

b = a++;
document.getElementById('increment').innerText =
  'After a++: a=' + a + ', b=' + b;

b += 1;
document.getElementById('assignment').innerText = 'After b+=1: b=' + b;

// Type Conversions
var age = 23.45636,
  age1 = 54,
  floatNumber = 2;
var strAge = age.toString();
var intAge = parseInt(age);
var floatAge = parseFloat(age1);

document.getElementById('typeAge').innerText = 'Type of age: ' + typeof age;
document.getElementById('stringAge').innerText =
  'Convert to String: ' + strAge + ' (' + typeof strAge + ')';
document.getElementById('intAge').innerText = 'Float to Integer: ' + intAge;
document.getElementById('floatAge').innerText = 'Integer to Float: ' + floatAge;
document.getElementById('numMethods').innerText =
  'Fixed 3 decimals: ' +
  floatNumber.toFixed(3) +
  ', Precision 3: ' +
  floatNumber.toPrecision(3);
document.getElementById('numConversion').innerText =
  'Number("434")=' +
  Number('434') +
  ', Number("   24   ")=' +
  Number('   24   ') +
  ', Number(true)=' +
  Number(true) +
  ', Number("ddsds")=' +
  Number('ddsds');

// String Methods
var studentFirstName = 'Runa',
  studentLastName = 'Jahan';
document.getElementById('concat').innerText =
  'Concatenation: ' + studentFirstName.concat(' ', studentLastName);
document.getElementById('length').innerText =
  'Length of Last Name: ' + studentLastName.length;
document.getElementById('lowercase').innerText =
  'Lowercase: ' + studentLastName.toLowerCase();
document.getElementById('uppercase').innerText =
  'Uppercase: ' + studentLastName.toUpperCase();
document.getElementById('slice').innerText =
  'Slice (0,3): ' + studentLastName.slice(0, 3);
document.getElementById('charAt').innerText =
  'Char at index 3: ' + studentFirstName.charAt(3);
