let countNum = document.querySelector("#countNum");
let buttonDiv = document.querySelector("#buttonDiv");
let btnDecrease = buttonDiv.children[0];
let btnReset = buttonDiv.children[1];
let btnIncrease = buttonDiv.children[2];
let num = 0;
countNum.innerText = `${num}`;
btnIncrease.addEventListener("click", (e) =>{
    e.stopPropagation();
    num++;
    countNum.innerText = `${num}`;
    if(num > 0){
        countNum.style.color = "rgb(0, 200, 0)";
    }else if(num < 0){
        countNum.style.color = "red";
    }else if(num === 0){
        countNum.style.color = "black";
    }
})
btnReset.addEventListener("click", (e) =>{
    e.stopPropagation();
    num = 0;
    countNum.innerText = `${num}`;
    if(num > 0){
        countNum.style.color = "rgb(0, 200, 0)";
    }else if(num < 0){
        countNum.style.color = "red";
    }else if(num === 0){
        countNum.style.color = "black";
    }
})
btnDecrease.addEventListener("click", (e) =>{
    e.stopPropagation();
    num--;
    countNum.innerText = `${num}`;
    if(num > 0){
        countNum.style.color = "rgb(0, 200, 0)";
    }else if(num < 0){
        countNum.style.color = "red";
    }else if(num === 0){
        countNum.style.color = "black";
    }
})