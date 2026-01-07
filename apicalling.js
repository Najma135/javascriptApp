//api calling logic with async await
const getTodos = async() => {
    try{
       const res = await fetch("https://jsonplaceholder.typicode.com/todos"); 
       const data = await res.json();
       console.log(data);
    }  
    catch(error){
        console.log(error);
    }
};
getTodos();