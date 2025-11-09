// let button = document.querySelector("button");
// let img = document.querySelector("img");
// button.addEventListener("click", (e) =>{
//     e.stopPropagation();
//     fetch("https://dog.ceo/api/breeds/image/random")
//       .then(response => response.json())
//       .then(json =>{
//         img.setAttribute("src", json.message);
//       })
// })

// that's call back hell//////////
// let button = document.querySelector("button");
// let callBack = (type, url, func) =>{
//   const xhr = new XMLHttpRequest();
//   xhr.responseType = "json";
//   xhr.addEventListener("load", () =>{
//     func(xhr.response)
//   })
//   xhr.open(type, url);
//   xhr.send();
// }
// callBack("GET", "https://dummyjson.com/users", (userData) =>{
//   callBack("GET", `https://dummyjson.com/posts/user/${userData.users[5].id}`, (postData) =>{
//   })
// })
// and that's call fix call back hell////////
let callFunc = (type, url) =>{
  const xhr = new XMLHttpRequest(); 
  xhr.responseType = "json";
  const promise = new Promise((resolve, reject) =>{
    xhr.addEventListener("load", () =>{
      resolve(xhr.response);
    })
    xhr.addEventListener("error", () =>{
      reject("something went wrong");
    })
  })
  xhr.open(type, url);
  xhr.send();
  return promise;
}
callFunc("GET", "https://dummyjson.com/users")
  .then((userData) =>{
    console.log(userData.users);
  })
  .catch((err) =>{
    console.log(err);
  })