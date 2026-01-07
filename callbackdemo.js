//callback function with synchronous 
console.log("HI");
let prices = [20000,30000,40000,50000];
let newPrices = prices.filter(( val)=> {       //callback function
    return val>20000;
});
console.log(newPrices);
console.log("hello");
