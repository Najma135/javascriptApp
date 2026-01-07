//loops in js
//for loop
for(let i=1;i<=10;i++){
    console.log(i);
}
//while
let j=1;
while(j<=10){
    console.log("j value is:",+j);
    j++;

}
let n=1;
do{
    console.log("n value is:",+n);
    n++;
}while(n<=10);

//new loops in advance js[ES6]
/*
 They are 1)for-of  2)dor-in
 these loops are used to work with iterables(string,array,object)
*/
let pneeds=["realme","vivo","samsung","LG"];
//for in is for retriving values from array
for (names of pneeds) {
    console.log(names);
}
let empinfo={
    eid:1001,
    ename:"najma",
    eaddress:"addanki",
    esalary:50000
}
//for in is for retriving values from objects
for(let info in empinfo){
    console.log(empinfo[info]);
}