//call back chaining
const stdDetails = () => {
    console.log("studentInfo");
    setTimeout(() => {
        let rollNums = [1,2,3,4];
        console.log(rollNums);
        setTimeout((rollnum) => {
            let data = {
                sname:"Najma",
                qualification:"btech"
            }
            console.log(`student name is ${data.sname} qualification is ${data.qualification}
                rollnumber is ${rollnum}`);
        },2000,rollNums[1])
    },2000)
}
stdDetails();
//if we implemented with multiple callbacks there may be a call back hell problem
