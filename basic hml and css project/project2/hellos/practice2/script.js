let container = document.querySelector(".container");
let plus = document.querySelector(".plus");
let button = document.querySelector("button");
let from = document.querySelector("from");
let childDiv = container.children;
let inscris = 0;
let addFunc = () =>{
    let div = document.createElement("div");
    let img = document.createElement("img");
    let p = document.createElement("p");
    container.appendChild(div);
    div.appendChild(img);
    img.src = `https://github.com/PokeAPI/sprites/blob/master/sprites/pokemon/${inscris++}.png?raw=true`;
    div.appendChild(p);
    img.classList.toggle("picture");
    p.innerText = inscris;
    p.classList.toggle("para");
    div.classList.add(`childDiv${inscris}`);
}
plus.addEventListener("click", addFunc)
container.addEventListener("click", (e) =>{
    let element = e.target;
    container.removeChild(element);
    if(childDiv.length === 0)inscris = 0;
})
// for(let i = 1; i <= 1000; i++){
//     plus.click();
// }
// let value = setInterval(() =>{
//     if(inscris === 1000){
//         clearInterval(value);
//     }
//     plus.click();
// },200)
// for(let i = 1; i <= 10; i++){
//     num++;
// }
let Value = setTimeout(() =>{

    alert("hello")
}, 10000)
from.addEventListener("click", () =>{
    from.reset();
})