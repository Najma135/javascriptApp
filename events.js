//event logic
function buttonResult(){
    alert("hi");
};
let buttonValue = document.getElementById("demo");
buttonValue.addEventListener("click",buttonResult);
//using arrow functio
const buttonResult1=() => {
    alert("hello");
};
let buttonValue1 = document.getElementById("demo1");
buttonValue1.addEventListener("click", buttonResult1);
let info_val = document.getElementById("info");
const mouseoverres=() =>{
    info_val.style.color="blue";
};
const mouseouters=() => {
    info_val.style.color="black";
};
info_val.addEventListener("mouseover" , mouseoverres);
info_val.addEventListener("mouseout",mouseouters);
//on input logic
let input_val=document.getElementById("firstname");
let para_val=document.getElementById("sample");
const onipres=() => {
    let input_info =info_val.val;
    para_val.textContent=input_info;
};
info_val.addEventListener("input",onipres);
