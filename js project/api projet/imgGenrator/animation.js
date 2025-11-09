// this file create for adding classList for animation in the css file
let mainSection = document.querySelector("main");
const callection = ["firstStar", "secondStar", "thirdStar"];
setInterval(() =>{
    let starDiv = document.createElement("div");
    mainSection.appendChild(starDiv);
    starDiv.classList.add("star")
    let randomNum = Math.floor(Math.random() * 3);
    starDiv.classList.add(callection[randomNum]);
    setTimeout(() =>{
        starDiv.remove()
    }, 2000)
}, 7000);
// console.dir(star.classList);