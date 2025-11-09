let body = document.querySelector("body");
let card = document.querySelector(".card");
let sub = document.querySelector(".sub");
let incris = 1;
let addFunc = () =>{
    let card = document.createElement("div");
    card.classList.add("card");
    card.innerText = incris++;
    body.appendChild(card);
}
let childDivs = body.children;
let subFunc = () =>{
    body.removeChild(childDivs[incris--])
}
card.addEventListener("click",addFunc);
sub.addEventListener("click",subFunc)
