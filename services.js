//api calling logic using aync await
const getDetails = async() => {
    //request data gathering logic
    let userId = document.getElementById("userid").value;
    let para = document.getElementById("simple");
    let result = document.getElementById("sample");
    //validation logic
    if(userId == ""){
        alert("pls enter user id");
        return;
    }
    para.style.display="block";
    //business logic
    try{
      const[userres,postres] = await Promise.all([
        fetch(`https://jsonplaceholder.typicode.com/users/${userId}`),
        fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`),
      ]);
      const userData = await userres.json();
      const postData = await postres.json();
      result.innerHTML = `
      <h3>${userData.name}</h3>
      <p>${userData.email}</p>
      <h3>post</h3>
      <ul>
      ${postData.map((item) => `<li>${item.title}</li>`)}
      </ul>`
    }
    catch(error){
        result.innerHTML = "<h3>something went wrong</h3>";
    }
};