// let keysDiv = document.querySelector("#keys-div");
let template = document.querySelectorAll(".template");
let para = document.querySelector(".para");
// template.addEventListener("click", (e) =>{
//     // e.stopPropagation();
//     // alert("hello");
//     let value = e;
//     // para.innerHTML = value;
//     console.dir(value);
//     // para.innerText = value;
// } )
let array = [];
template.forEach((e) =>{
    e.addEventListener("click", (e) =>{
        let value = e.target.innerText;
        console.dir(value);
        array.push(value);
        para.innerText = array;
    })
});