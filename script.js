console.log("hello class");
let fname = "John";
console.log(fname);
console.log(typeof fname);

// first name redeclaration unalowed

fname="Jane"; // reasign allowed
console.log(fname);
console.log(typeof fname);

var salary = 1000;
console.log(salary);
console.log(typeof salary); 

let seasons=["spring", "summer", "autumn", "winter"];
console.log(seasons);
console.log(typeof seasons);

var j=0;
for(let i=0; i<10; i++){
    j=j+i; }
console.log(j);

let flag1=true;
let flag2=false;

console.log((flag1 !=flag2) || (2<3));
console.log((flag1 !=flag2) && (2<3));

var j=0;
for(let i=0; i<10; i=i+2)  {
   j=j+i;
}
console.log(j);


function add(num1,num2){
    return num1+num2
}
//let num1=10
//let num2=20
//let output=add(num1,num2)
//console.log(`sum of ${num1} and ${num2} is ${output}`)

const greet = ()=>(console.log("hello class"))
greet()

const addnum = (n1, n2)=>(n1+n2)
let num1=10
let num2=20
console.log(addnum(num1,num2))

const calculate = (a, b, operator) => {
  switch (operator) {
    case "+":
      return a + b;

    case "-":
      return a - b;

    case "*":
      return a * b;

    case "/":
      if (b === 0) {
        return "Cannot divide by zero";
      }
      return a / b;

    case "%":
      return a % b;

    default:
      return "Invalid operator";
  }
};


console.log(calculate(10, 5, "+")); 
console.log(calculate(10, 5, "-")); 
console.log(calculate(10, 5, "*")); 
console.log(calculate(10, 5, "/")); 
console.log(calculate(10, 5, "%")); 
console.log(calculate(10, 5, "2")); 

let ages=[25, 30, 35, 40, 45];
console.log(ages);
filtredAges=ages.filter((age)=>age>30)
console.log(filtredAges);

let words = ["apple", "banana", "cherry", "date", "strawberry"];
console.log(words);
fw = words.filter((word) => word.length > 5);
console.log(fw);