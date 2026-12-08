// task 1

for(let i=1; i<=100; i++){
    console.log(i);
}
 console.log('\n');
// task 2

let sum=0;
for(let i=1; i<=100; i++){
    sum=sum+i;
    console.log(sum);
}
   console.log('\n');
// task 3

let num=5;
for(let i=1; i<=10; i++){
    let result=num*i;
    console.log(num+"*"+i+"="+result);
}
   console.log('\n');

// task 4

for(let i=1; i<=100; i++){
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
console.log('\n');

//task 5
for(let i=1; i<=50; i++){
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
   console.log('\n');



//task 6

let stars='';
for(let r=1; r<=10; r++){
    stars+='*';
    console.log(stars);
}
   console.log('\n');



// 1. في حلقة (for): بنكتب البداية (Start) وشرط الاستمرار (Condition) ومقدار الزيادة أو النقصان (Steps) كلهم في سطر واحد داخل قوس الـ for وبتُستخدم غالباً لما نكون عارفين عدد مرات التكرار مسبقاً.
// 2. في حلقة (while): بنكتب البداية قبل الـ while والشرط فقط داخل قوس الـ while أما الزيادة أو النقصان (Steps) فبتتكتب في نهاية الكود بعد الطباعة قبل قفلة قوس الـ while وبتُستخدم غالباً لما التكرار يعتمد على تحقق شرط معين.
