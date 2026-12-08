function sum(num1,num2){
return num1+num2;

}
console.log(sum(10,20));

console.log('\n');

// task 2

function factorial(num){
    if(num==0 || num==1){
        return 1;
    }
    let  result=1;
    for(let i=1; i<=num; i++){
        result=result*i ;
    }
    return result;
}
 console.log(factorial(5));

 console.log('\n');


// task 3

function isPrime(number){
    if(number <= 1){
        return'${number} isnt a primer number';
    }
    for(let i =2; i<number; i++){
        if(number % i == 0){
            return '${number} isnt a prime number';      
            }
    }
   return '${number}is a prime number';
}
   console.log(isPrime(5));

   console.log('\n');

// task 4

let x='ahmed';
for(let i=5; i >= 0; i--){
    console.log(x [i])
}
  console.log('\n');

// task 5
let emptyName="";
let studentName="ahmed";
console.log(emptyName && studentName);
console.log(emptyName || studentName);

console.log('\n');
//task 6
for(let i=1; i <= 100; i++){
    if(i%3==0 && i%5==0){
        console.log('FizzBuzz');
    }
    else if(i%3==0){
        console.log('Fizz');
    }
    else if(i%5==0){
        console.log('Buzz');
    }
    else{
        console.log(i);
    }
}