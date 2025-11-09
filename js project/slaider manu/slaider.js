let openManu = document.querySelector(".open");
let mauBox = document.querySelector(".linkManu");
let crosIcon = document.querySelector(".cros").children[0];

openManu.addEventListener("click", (e) =>{
    e.stopPropagation();
    mauBox.classList.toggle("open");
    crosIcon.classList.toggle("hover");
})
crosIcon.addEventListener("click", (e) =>{
    e.stopPropagation();
    mauBox.classList.remove("open");
    crosIcon.classList.remove("hover");
})