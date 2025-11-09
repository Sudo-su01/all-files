// let data = document.querySelector(".data");
// let button = document.querySelector(".button1");
// let img = document.querySelector("img");;
// let blocker = document.querySelector(".blocker");

// button.addEventListener("click", (e) =>{
//     e.stopPropagation();
//     const xhr = new XMLHttpRequest();
//     xhr.open("GET", "https://dog.ceo/api/breeds/image/random");
//     xhr.send();
//     xhr.responseType = "json";
//     xhr.addEventListener("load", () =>{
//         img.setAttribute("src", `${xhr.response.message}`);
//     })
//     console.log(xhr);
//     // const xhr = xhr("https://dog.ceo/api/breeds/image/random");
// })
// button.addEventListener("click", (e) =>{
//    e.stopPropagation();
//    const xhrData = new XMLHttpRequest();
//    xhrData.addEventListener("load", () =>{
//        img.src = JSON.parse(xhrData.response).message;
//     })
//     xhrData.open("GET", "https://dog.ceo/api/breeds/image/random", false);
//     xhrData.send();
// })

// blocker.addEventListener("click", (e) =>{
//     e.stopPropagation();
//     let startTime = Date.now();
//     let currentTime = startTime;
//     while(startTime + 5000 > currentTime){
//     currentTime = Date.now();
//     }
// })
// let func = (call, back, foo) =>{
//     console.log(call);
//     console.log(back);
// };
// func("hello", (message, another) =>{
//     console.log(message);
//     console.log(another);
// }, "my future wife");

// func("hello");
// func( false, "hello");
// console.log(2/3);
// console.log(2%3);
const data = {
    userName: "anon",
    adress: "west bengale",
    phone: 8927158720,
    array: [1, 4, 5, 6, 7,8],
    adiionalData:{
        nikName: "anon",
        flladress: "pestarJhar",
        whatsAppNum: 984759123,
        pin: 736179
    }
}
console.log(data.dataa?.nikName || "hello");