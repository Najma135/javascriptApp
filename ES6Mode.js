//MULTI LINE STRINGS
//back tick syntax
let info = `Welcome to IT,
WELCOME TO VIGNAN,
WELCOME TO MERN STACK`;
console.log(info);
//string interpolation
let firstName="najma";
let lastName="syed";
console.log(`${firstName} ${lastName}`);
//array destructing
let pnames = ["realme", "lg" , "vivo" ];
let[brand1,brand2,brand3] = pnames;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//object destructing
const movieInfo = {
    moviName: "Bhaubali",
    heroName: "Prabhas",
    directorName: "Rajamouli"
};
let{moviName,heroName,directorName} = movieInfo;
console.log(moviName);
console.log(heroName);
console.log(directorName);