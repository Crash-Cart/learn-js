// CodeAcademy Exercise : Conditionals
let userName = ''
let uN = userName || 'Joey'

uN ? console.log(`Hello, ${uN}!`) : console.log('Hello!');

let userQuestion = 'Am I pretty?'
console.log(`${uN}, you ask the question: ${userQuestion}`);

let randomNumber = Math.floor((Math.random())*8);
let eightBall = ''

switch(randomNumber){
  case 0:
  eightBall = 
  'It is decidedly so';
  break;
  case 1:
  eightBall = 
  'Reply hazy try again';
  break;
  case 2:
  eightBall = 
  'Cannot predict now';
  break;
  case 3:
  eightBall = 
  'Do not count on it';
  break;
  case 4:
  eightBall = 
  'My sources say no';
  break;
  case 5:
  eightBall = 
  'Outlook not so good';
  break;
  case 6:
  eightBall = 
  'Signs point to yes';
  break;
  case 7:
  eightBall = 'eh. maybe.';
  break;

}
console.log(eightBall)

