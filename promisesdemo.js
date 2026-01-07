//promises demo
const movieRating = new Promise((resolve,reject) => {
    let rating = 3;
    if(rating > 4){
        resolve("Good Movie");
    }
    else{
        reject("Waste of your time");
    }
})
//two call promise
movieRating.then((result) => {
    console.log(result);

}).catch((result) => {
    console.log(result);
})