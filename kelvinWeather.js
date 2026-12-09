/* This is a beginner project from CodeAcademy Called Kelvin Weather.
It helped to strengthen basic concepts and syntax of js.*/

// constant variables to store temperatures
// const kelvin = 293;
const kelvin = 0; // testing absolute zero 
const celsius = kelvin - 273;
// Conversion from F to C: F = C * (9/5) + 32
let fahrenheit = celsius*(9/5)+32;
// round the variable down to whole int
fahrenheit = Math.floor(fahrenheit);

console.log(`The temperature is ${fahrenheit} degrees Fahrenheit.`);

// Extra challenge to convert C to Newton scale. N =C*(33/100)
let newtons = celsius*(33/100);

newtons = Math.floor(newtons)

console.log(`The temperature in newtons is ${newtons}.`)