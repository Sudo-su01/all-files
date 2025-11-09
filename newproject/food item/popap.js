let box = document.querySelector(".box");
let box2 = document.querySelector(".box2");
let button = document.querySelector(".btn");
let closeIcon = document.querySelector(".cros-icon");
let inputDiv = document.querySelector(".input-div");
let inputFild = inputDiv.children[0];
let submitBtn = inputDiv.children[1];
let value;
button.addEventListener("click", (e) =>{
    e.stopPropagation();
    box2.classList.add("open");
    inputFild.value = "";
})
closeIcon.addEventListener("click", (e) =>{
    e.stopPropagation();
    box2.classList.remove("open");
})
inputFild.addEventListener("input", (e) =>{
    value = e.target.value;
})
submitBtn.addEventListener("click", (e) =>{
    e.stopPropagation();
    if(inputFild.value.length >= 10){
        box2.classList.remove("open");
    }else if(inputFild.value.length === 0){
        alert("Hello! user you entered Nothing");
    }else{
        alert("Hello! user enter a valid email");
    }
})