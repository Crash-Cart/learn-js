/* A beginner intro to js project from CodeAcademy.
 12/9/26 */

// Conversion of dog and human years

// First two years of a dog's life are 10.5 years each
// Each subsequent year is 4 years each.

/* start project code */
// My age
const myAge = 35;
// set variable for early years
let earlyYears = 2;
earlyYears *= 10.5;
// Since first two years are accounted for in earlyYears, total age can be decreased by 2
let laterYears = myAge - 2;
// age in dog years after the first 2 years
laterYears *= 4;
// test: success
// console.log(laterYears + ' ' + earlyYears)

// Total age in dog years
let myAgeInDogYears = earlyYears + laterYears;
// store name in lower case
let myName = "Joey".toLowerCase();
// Display the given sentence using string interpolation:
console.log(
  `My name is ${myName}. I am ${myAge} years old in human years, which is ${myAgeInDogYears} years old in dog years.`
);

// My dog is 9 years old, so he's 14 years older than me!
