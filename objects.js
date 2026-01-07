//objects in js
const movieInfo={
    movieName:"akhanda2",
    heroName:"balayya",
    directorName:"boyapati"
}
//how to get properties
console.log(movieInfo.heroName);
console.log(movieInfo["directorName"]);//accesser
//for in
for(let info in movieInfo){
    console.log(movieInfo[info]);
}
//advance object methods[ES6+]
//object.keys
Object.keys(movieInfo).forEach((key) => {
    
    console.log(key);
})
//to get only values
Object.values(movieInfo).forEach((values) => {
    console.log(values);
})
//to get both keys and values => object.entries
Object.entries(movieInfo).forEach((entry) =>{
    console.log(entry[0]+ " " + entry[1]);
} )
//for of
for (const [info,infovalue] of Object.entries(movieInfo)) {
    console.log(info+ " " + " "+ infovalue);
}
//i need to explore more on objects

//nested object
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj.cars[0].models);
//cart object
const order={
    proucts:[
        { pid: 1001,pname:"drone",pnprice:5000 },
        { pid: 1002, pname: "AC", pprice:30000}     
    ],
    shippingAddress:{
        street:"vadlamudi",
        pincode:522213,    
    },
    userinfo:{
        uid:2001,
        uname:"najma",
    }
}
console.log(order.userinfo.uname);