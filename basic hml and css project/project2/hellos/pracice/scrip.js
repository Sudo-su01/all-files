let conainer = document.querySelector(".conainer");
let userName = document.querySelector("#username");
let para = document.querySelector("p");
let button = document.querySelector("button")
let singalClikcFunc = () =>{
    alert("inpu fild was clicked one time");
}
let dblClickFunc = () =>{
    alert("input fild was clicked tow times")
}
// userName.addEventListener("click", singalClikcFunc)
// userName.addEventListener("dblclick", dblClickFunc)
let inputValue;
userName.addEventListener("input", (e) =>{
    inputValue = e.target.value;
})
let printText = () =>{
    para.innerText = inputValue;
}
button.addEventListener("click",printText)
if(userName === ""){
    para.innerText = "";
}