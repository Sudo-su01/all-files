let crosIcon = document.querySelector(".cros");
let navTag = document.querySelector(".nav-tag");
let manu = document.querySelector(".manu");
let manuDiv = document.querySelector(".manu-div");
let body = document.querySelector("body");
manu.addEventListener("click", (e) =>{
    e.stopPropagation();
    navTag.classList.toggle("open");
    manuDiv.classList.toggle("close")
})
crosIcon.addEventListener("click", (e) =>{
    e.stopPropagation();
    navTag.classList.remove("open");
    manuDiv.classList.remove("close");
})
body.addEventListener("click", (e) =>{
    navTag.classList.remove("open");
    manuDiv.classList.remove("close");
})