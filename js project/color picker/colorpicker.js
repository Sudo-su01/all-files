let button = document.querySelector("button");
let code = document.querySelector(".code");
let display = document.querySelector(".display");
let red;
let green;
let blue;
code.innerText = `RGB (255, 255, 255)`
button.addEventListener("click", (e) =>{
    e.stopPropagation();
    red = Math.floor(Math.random() * 256) ;
    green = Math.floor(Math.random() * 256);
    blue = Math.floor(Math.random() * 256);
    display.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
    code.innerText = `RGB ( ${red}, ${green}, ${blue} )`
})
