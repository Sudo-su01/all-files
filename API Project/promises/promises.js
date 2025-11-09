// let func = (request, url, callBack) =>{
//     const xhr = new XMLHttpRequest();
//     xhr.responseType = "json";
//     xhr.open(request, url);
//     xhr.send();
//     xhr.addEventListener("load", () =>{
//         callBack(xhr.response);
//     })
// }

// func("GET", `https://dummyjson.com/users`, (userData) =>{
//     console.log(userData);
//     func("GET", `https://dummyjson.com/posts/user/${userData.users[0].id}`, (postData) =>{
//         console.log(postData);
//         func("GET", `https://dummyjson.com/comments/post/${postData.posts[0].id}`, (commentData) =>{
//             console.log(commentData);
//             func("GET", ``, ())
//         })
//     })
// })

// let resolvedBtn = document.querySelector(".resolve");
// let rejectBtn = document.querySelector(".reject");
// const p = new Promise((resolved, rejected) =>{
//     resolvedBtn.addEventListener("click", () =>{
//         setTimeout(() =>{
//             resolved("fulfill completed");
//             console.log(p);
//         }, 4000);
//     });
//     rejectBtn.addEventListener("click", (e) =>{
//         e.stopPropagation();
//         setTimeout(() =>{
//             rejected("promise rejected");
//         },4000)
//     });
// });
// p.then((data) =>{
//     setTimeout(() =>{
//         console.log(data);
//     }, 4000);
// })
// p.catch((err) =>{
//     console.log(err);
// })

// const prom = new Promise((resolve, rejecte) =>{
//     resolvedBtn.addEventListener("click", (e) =>{
//         e.stopPropagation();
//         resolve("promis resolved");
//     });
//     rejectBtn.addEventListener("click", (e) =>{
//         e.stopPropagation();
//         rejecte("promise rejected");
//     });
// });
// prom.then((data) =>{
//     console.log(data);
// })
// prom.catch((err) =>{
//     console.log(err);
// }).then(()=>{
//     console.log("hello");
// })
const request = (type, url) =>{
    const xhr = new XMLHttpRequest();
    xhr.responseType = "json";
    const promise = new Promise((resolved, rejected) => {
        xhr.addEventListener("load", () =>{
            resolved(xhr.response);
        });
        
    });
    xhr.open(type, url);
    xhr.send();
    return promise;
}
request("GET", `https/dummyjson.com/users`)
    .then((userData) =>{
        console.log(userData);
    })
    .catch((err) =>{
        console.log(err);
    })