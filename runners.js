// More CA conditionals practice

let raceNumber = Math.floor(Math.random() * 1000);
let earlyReg = true;
let age = 18;

if (age >= 18 && earlyReg) {
  raceNumber += 1000
}

console.log(`Age: ${age} | \
Bib: ${raceNumber} | \
Early Registration: ${earlyReg ? 'Yes' : 'No'}`);

if (age >= 18 && earlyReg) {
 console.log(`\nBib ${raceNumber}, you race at 09:30`) 
} else if (age >= 18 && !earlyReg){
  console.log(`\nBib ${raceNumber}, you race at 11:00`) 
} else if (age < 10) {
console.log(`\nBib ${raceNumber}, you race at 12:30 \n\nPlease see registration desk with your parent or guardian before the race!`)
}else {
  console.log(`\nBib ${raceNumber}, you race at 12:30`)
}
