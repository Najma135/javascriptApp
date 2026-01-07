//datatypes in javascript
var empid = 1001; // number
console.log(typeof empid);
var esalary = 45000.99; //number
console.log(typeof esalary);
var num= 45007777676; //number
console.log(typeof num);
var ename = "najma"; //string
console.log(typeof ename);
var pemp = true; //boolean
console.log(typeof pemp);
var mbenifits; //undefined
console.log(typeof mbenifits);
var pf=null;//object
console.log(typeof pf);
var empdesg = ["HR","Manager","Developer"];//object
console.log(typeof empdesg);
var custinfo = {
    cid : 3001,
    cname : "Najma",
    caddress : "guntur"
}//objrct
console.log(typeof custinfo);
//advanced datatypes(ES6)
var tcsturnover = BigInt(67543780986443663368766) //bigint
console.log(typeof tcsturnover);
var pname = Symbol("samsung"); //symbol
console.log(typeof pname);
var pname1 = Symbol("samsung");
console.log(typeof pname1);
console.log(pname != pname1);
console.log(pname == pname1);