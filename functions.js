//functions in js
function showMessage(){
    console.log("welcome to js function");

}
showMessage();
//function with parameters
function addNumbers(a , b){
    console.log("sum is: "+ (a+b));
         
}
addNumbers(24,43);
//how to return a value from function
function mulNumbers(x,y){
    return x*y;

}
let result = mulNumbers(7,3);
console.log(result);
//new function syntax for ES6-arrow functions
const arrowDemo = () => {
    console.log("this is arrow function");
}
arrowDemo();
//arrow function with parameters
const sumNumbers=(a,b) => {
    console.log("sum is: "+ (a+b));
}
sumNumbers(34,54);
//arrow function with simple example
//rest parameter
const printNumbers=(a,b,...c) => {
    console.log(a);
    console.log(b);
    console.log(c);
}

printNumbers(10,20,30,40,50);

//default parameters
const addNums = (x,y=20) => {
    console.log(x+y);
}
addNums(10,50);