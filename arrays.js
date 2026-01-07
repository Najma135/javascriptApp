//arrays in js
let pnames = ["realme","LG","samsung","vivo"]; //literal syntax
let prices = new Array(20000,30000,50000,40000); //object syntax
//to get values
console.log(pnames[2]);
//for of to get all values of array
for (names of pnames) {
  console.log(names);
}
//for each method
let productNames = pnames.forEach((val)=>{
    console.log(val);
});//known as callback function
//to add values in array
//push method,unshift,splice methods are use t add arrays
pnames.push("poco");
console.log(pnames);
//unshift
pnames.unshift("oppo");
console.log(pnames);
//splice => to add elements in anywhere
pnames.slice((2, 0),"nothing", "oneplus");
console.log(pnames);
//to remove elements in array
//pop,shift,splice
pnames.pop();
console.log(pnames);//removes last index value
pnames.shift();
console.log(pnames);//removes 1st index value
pnames.splice(2,1);
console.log(pnames);//removes value after index2
//to get portion of array  values
//slice method
console.log(pnames.slice(2,4));//lg,samsung
console.log(pnames.slice(-4, -2));//nothing,lg
//to sort
prices.sort();
console.log(prices);
prices.reverse();
console.log(prices);
pnames[2] = "lg pro";
console.log(pnames);
//to concat
let pnames1=["mac","micromax"];
console.log(pnames.concat(pnames1));
//new technique-spread operator
let brands = [...pnames,...pnames1];
console.log(brands);//same like concat
//array advanced methods(ES6 arrays)
//reduce method
let sum=prices.reduce((tot,val) => {
    return tot + val;
});//reduce-call back method
console.log(sum);
//map method
let offerPrice=prices.map((val) => {
    return val - 4000;
});
console.log(offerPrice);
//i need to explore more