// let img = document.querySelector("img");
// let container = document.querySelector(".container");
// let body = document.querySelector("html");
// for(let c = 1; c <= 1000; c++){
    // let inText = containner.appendChild(div.cloneNode(true));
    // inText.innerText = `${c}`;
    // img.setAttribute("src",`https://github.com/PokeAPI/sprites/blob/master/sprites/pokemon/${c}.png?raw=true`)
    // container.appendChild(img.cloneNode())
    // div.innerText = `${c}`;
// // }
// for(let i = 0; i <= 100; i++){
//     img = document.createElement("img");
//     img.src = `https://github.com/PokeAPI/sprites/blob/master/sprites/pokemon/${i}.png?raw=true`
//     container.appendChild(img);
// }
// let container = document.querySelector(".container");
// let img = document.createElement("p");
// img.innerText = "hello";
// container.appendChild(img);
// img.classList.add("para");
// img.classList.toggle("name")
// let container = document.querySelector(".container");
// let img = document.querySelector("img");
// img.src = ""
// container.appendChild()

let container = document.querySelector(".container");
// for(let i = 1; i <= 50; i++){
//     let gaherDiv = document.createElement("div");
//     container.appendChild(gaherDiv);
//     let img = document.createElement("img");
//     img.src = `https://github.com/PokeAPI/sprites/blob/master/sprites/pokemon/${i}.png?raw=true`;
//     let para = document.createElement("p");
//     para.innerText = `${i}`
//     gaherDiv.appendChild(img);
//     gaherDiv.appendChild(para);
//     para.classList.toggle("para");
//     gaherDiv.classList.add(`hello${i}`);
//     gaherDiv.setAttribute("onclick","hello()")
// }
let inScris = 0;
let plus = () =>{
    let gatherDiv = document.createElement("div");
    container.appendChild(gatherDiv);
    let img = document.createElement("img");
    inScris = inScris + 1;
    img.src = `https://github.com/PokeAPI/sprites/blob/master/sprites/pokemon/${inScris}.png?raw=true`;
    let p = document.createElement("p");
    p.innerText = inScris;
    gatherDiv.appendChild(img);
    gatherDiv.appendChild(p);
    // alert("hello");
    // let childDiv = container.children;
}


// let div = container.children;
// console.log(div);
// let logHello = () =>{
//     confirm("it's work")
// }
let confirm1 = () =>{
    confirm("it's works")
}
let plus1 = document.querySelector(".plus");
plus1.addEventListener("click", plus)
let childDiv = container.children;
let div5 = childDiv[2].children;
// console.log(div5[1]);
div5[1].addEventListener("click", confirm1);


// let min = () =>{
//     container.removeChild(div[0]);
// }
// let childDiv = div.children;
// div5.addEventListener("click")

// let div = container.children;
// console.log(div.length);
// console.log(inScris);

// let div67 = container.children[66];
// let div = container.children;
// container.removeChild(div[3])
// let div = container.children;
// div[3].setAttribute("onclick","click")

// let container = document.querySelector(".container");
// let div = document.createElement("div");
// let img = document.createElement("img");
// let p = document.createElement("p");
// for(let i = 0; i <= 100; i++){

// }
// let conainer = document.querySelector(".conainer");
// let div = conainer.children;
// let hi = () =>{
//     alert("clicked");
    // conainer.removeChild(div[4]);
// }
// console.log("hello world");