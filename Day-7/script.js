//Function
function hello(){
    console.log('hello wrold');
}
hello();
hello();
hello();
console.log('\n');

//فوائد الفاكشن: إن بكتب الكود لمرة واحدة وأقدر إني أنادي عليه في أي مكان في البرنامج بتاعي.

//Function
function hello(name){
    console.log('hello '+name);
}
hello('youssef');
hello('ali');
hello('doha');
hello('ahmed');
console.log('\n');

//Calculate Weekly

function calcWeek(week){
    let result = week*7;
    console.log(result);
}
calcWeek(200);

console.log('\n');

//CircleArea
function calcCircleArea(radius){
    if(typeof radius !=="number" || Number.isNaN(radius) || radius<=0){

    return "من فضلك أدخل رقماً أكبر من الصفر";
    }
    const PI=Math.PI;
    const area=PI*(radius*radius);
    return Number(area.toFixed(2));


 }
     console.log(calcCircleArea(5));

//
function calc(  ...numbers  ){


    let result=0;


     for(let i=0; i < numbers.length; i++){
        result +=numbers[i];
     }
     console.log(result);

}

calc(5,2);

console.log('\n');

//Function Declaration
function convertCurrency(amount,rate=1){
return amount*rate;
}
console.log(convertCurrency(100));

console.log('\n');

//Function Expression

const convertCurrencyExpr=function(amount,rate=1){
    return amount*rate;
    }
    console.log(convertCurrencyExpr(100));

    console.log('\n');

//Arrow Function

const convertCurrencyArrow=(amount,rate=1)=>amount*rate;

console.log(convertCurrencyArrow(100,50));

console.log('\n');


//
function createCounter() {

  let count = 0;

  
  return {
    increment: function () {
      count++;
      return count;
    },
    decrement: function () {
      count--;
      return count;
    },
    getValue: function () {
      return count;
    },
    reset: function () {
      count = 0;
      return count;
    }
  }
}

const myCounter = createCounter();

console.log(myCounter.increment()); 
console.log(myCounter.increment()); 
console.log(myCounter.getValue());  
console.log(myCounter.decrement()); 
console.log(myCounter.count); 
myCounter.count = 100;       
console.log(myCounter.getValue());

console.log('\n');

//

const secretNumber = Math.floor(Math.random() * 100) + 1;

let guess = null;      
let attempts = 0;     

console.log("أهلاً بك في  تخمين الرقم بين 1 و 100.");

while (guess !== secretNumber){

  const input = prompt("أدخل تخمينك (رقم بين 1 و 100):");

  
  if (input === null) {
    console.log("تم إلغاء اللعبة.");
    break;
  }

  guess = Number(input);
  attempts++;
  if (isNaN(guess) || guess < 1 || guess > 100) {
    console.log(" فضلك أدخل رقماً صحيحاً بين 1 و 100.");
    attempts--; 
  } else if (guess < secretNumber) {
    console.log (`${guess}`)   
  } else if (guess > secretNumber) {
    console.log(` (${guess}`)
  } else {
    console.log (`${secretNumber}) ${attempts} `);
  }
}