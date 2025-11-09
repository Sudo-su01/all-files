// let div = document.querySelector(".div");
// window.addEventListener("keydown", (e) =>{
//     console.log(e.key);
// })
// window.addEventListener("keyup", (e) =>{
//     console.log(e.key);
// })
// window.addEventListener("keypress", (e) =>{
//     console.log(e.key);
// })
let container = document.querySelector(".container");
let button = document.querySelector("button");
// debugger;
// let isFilled = false;
// let startFunc = () =>{
//     container.innerHTML = "";
//     if(!isFilled){
//         for(let i = 1; i <= 12; i++){
//             let div = document.createElement("div");
//             container.appendChild(div);
//             div.classList.add("childDiv");
//         }
//     }
//     isFilled = !isFilled;
// }
let isFild = false;
let startFunc = () =>{
    container.innerHTML = "";
    if(!isFild){
        for(let i = 1; i <= 12; i++){
            let div = document.createElement("div");
            container.appendChild(div);
            div.classList.add("childDiv");
            div.innerText = i;
        }
    }
    isFild = !isFild;
}
button.addEventListener("click", startFunc,);
container.addEventListener("click", (e) =>{
    e.target.classList.toggle("click")
    if(e.target === container){
        container.classList.remove("click");
    }
});