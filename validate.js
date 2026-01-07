//js validation
//request data gathering logic
function validate(){
    let uname=document.getElementById("username").value;
    let pass=document.getElementById("password").value;
    let cnfpass=document.getElementById("cnfpassword").value;
    let mobilenumber=document.getElementById("mobilenumber").value;
    let regexp=/[a-z][A-Z]/;


//form validation logic
if(uname==""){
    alert("Boss Plase Enter Username");
    return false;
}
if (pass==""){
    alert("Boss Plase Enter passwoed");
    return false;
}
if(pass.length<8 || pass<12){
    alert("enter at least 8 characters and at most 12 charchters");
    return false;
}
if(!regexp.test(pass)){
    alert("password combination of small and capital letters");
    return false;
}
if(cnfpass == ""){
    alert("please re enter password");
    return false;
}
if(cnfpass != pass){
    alert("password should be match");
    return false;
}
if(mobilenumber==""){
    alert("enter mobile number");
    return false;
}
if(!regexp.test(phonenum)){
    alert("enter valid number");
    return false;
}
return true; 
}
