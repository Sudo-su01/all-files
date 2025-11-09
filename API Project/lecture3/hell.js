// let button = document.querySelector("button");

// let callFunc = (type, url) =>{
//     const xhr = new XMLHttpRequest();
//     xhr.responseType = "json";
//     const promis = new Promise((resolve, reject) =>{
//         xhr.addEventListener("load", () =>{
//             resolve(xhr.response);
//         })
//     })
//     xhr.open(type, url);
//     xhr.send();
//     return promis;
// }
// // button.addEventListener("click", (e) =>{
// //     e.stopPropagation();
// //     callFunc("GET", "https://dummyjson.com/users", (data) =>{
// //         callFunc("GET", `https://dummyjson.com/posts/user/${data.users[0].id}`, (data) =>{
// //             callFunc("GET", `https://dummyjson.com/comments/post/${data.posts[0].userId}`, (data) =>{
// //                 console.log(data);
// //             });
// //         });
// //     });
// // });
// callFunc("GET", `https://dummyjson.com/users`)
// .then((usersdata) =>{
//     console.log(usersdata);
// })