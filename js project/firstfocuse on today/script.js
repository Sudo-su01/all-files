// // access element;
// let add = document.querySelector(".add");
// let conrtainer = document.querySelector(".container");
// let delt = document.querySelector(".delt");
// let second_div = document.querySelector(".second-div");
// let firstP = document.querySelector(".firstP");
// let secondP = document.querySelector(".secondP");
// let colorDiv = document.querySelector(".colorDiv");
// // create Element;
// let div = document.createElement("div");
// let div1 = document.createElement("div");
// let inputValue;
// let childDivs;
// let nexNum = 1;
// let num = 1;
// add.addEventListener("click", (e) =>{
//     e.stopPropagation();
//     conrtainer.appendChild(div);
//     div.classList.add("parent-div");
//     div.appendChild(inputRmBtn);
//     input2.addEventListener("input", (e) =>{
//         e.stopPropagation();
//         inputValue = e.target.value;
//         if(inputValue.length === 6){
//             div.appendChild(button1);
//             button1.classList.add("button1");
//             button1.innerText = "✓";
//         };
//         if(inputValue.length === 5){
//             button1.remove();
//         };
//     });
//     button1.remove();
// });
// button1.addEventListener("click", (e) =>{
//     e.stopPropagation();
//     second_div.append(div1);
//     let gatherDiv = document.createElement("div");
//     let addPara = document.createElement("p");
//     let check = document.createElement("span");
//     check.classList.add("check");
//     div1.appendChild(gatherDiv);
//     gatherDiv.classList.add("gatherDiv");
//     gatherDiv.appendChild(div);
//     gatherDiv.appendChild(check);
//     gatherDiv.appendChild(addPara);
//     addPara.classList.add("addPara");
//     secondP.innerText = nexNum;
//     addPara.innerText = `${nexNum++}. ${inputValue}.`;
//     input2.value = "";
//     div.remove();
//     delt.addEventListener("click", (e) =>{
//         e.stopPropagation();
//         let divs = div1.children;
//         for(let i = 0; i <= divs.length; i++){
//             divs[i].remove();
//         }
//     })
//     check.addEventListener("click", (e) =>{
//         e.stopPropagation();
//         firstP.innerText = num++;
//         colorDiv.style.width = `${num / nexNum * 100}%`;
//         check.innerText = "✓";
//         check.classList.toggle("checkEffect");
//         addPara.style.color = "rgb(1, 148, 1)";
//         addPara.style.textDecoration = "line-through";
//     },{once:true});
// });
// delt.addEventListener("click", (e) =>{
//     nexNum = 1;
//     div1.remove();
//     div.remove();
//     input2.value = "";
// });
// inputRmBtn.addEventListener("click", (e) =>{
//     e.stopPropagation();
//     input2.value = "";
//     button1.remove();
// });
let trickButton = document.querySelector("#trickButton");
let croseButton = document.querySelector("#croseButton");
let addButton = document.querySelector("#addButton");
let delButton = document.querySelector("#delButton");
let input = document.querySelector(".input");
let content = document.querySelector(".content");
let firstP = document.querySelector(".firstP");
let secondP = document.querySelector(".secondP");
let container = document.querySelector(".container");
let goalsPara = document.querySelector(".goals-para");
let aboutGoals = document.querySelector(".aboutGoals");
let body = document.querySelector("body");
let secondSec = document.querySelector(".second-sec");
let inputValue;
let number = 1;
let progessNum = 0;
let num = 1;
// input fild function///////
input.addEventListener("input", (e) =>{
    inputValue = e.target.value;
    if(inputValue.length >= 8){
        trickButton.classList.add("visible");
    }else if(inputValue.length <= 8){
        trickButton.classList.remove("visible");
    }
    if(inputValue.length !== 0){
        container.classList.remove("error");
        goalsPara.classList.remove("errNoGoals")
        goalsPara.innerText = `Set all the essential goals`
    }else{
        container.classList.add("error");
    }
})
// add something grom input fill to content/////
secondP.innerText = progessNum;
trickButton.addEventListener("click", (e) =>{
    e.stopPropagation();
    let box = document.createElement("div");
    box.classList.add("box");
    content.appendChild(box);
    let p = document.createElement("p");
    let checkBox = document.createElement("span");
    checkBox.classList.add("checkBox");
    p.innerText = `${number}. ${inputValue}`;
    p.classList.add("addPara");
    box.appendChild(checkBox);
    box.appendChild(p);
    input.value = "";
    secondP.innerText = number;
    number++;
    progessNum++;
    trickButton.classList.remove("visible");
    checkFunc(checkBox, p);
    chekcBoxVisible(checkBox);
})
croseButton.addEventListener("click", (e) =>{
    e.stopPropagation();
    input.value = "";
    trickButton.classList.remove("visible");
})
const checkFunc = (checkBox, p) =>{
    checkBox.addEventListener("click", (e) =>{
        e.stopPropagation();
        firstP.innerText = num;
        checkBox.innerText = "✓";
        checkBox.classList.toggle("checkEffect");
        p.style.color = "rgb(0, 190, 0)";
        p.style.textDecoration = "line-through";
        checkBox.classList.add("checkEffect");
        num++;
    },{once:true});
}
addButton.addEventListener("click",(e) =>{
    e.stopPropagation();
    if(content.hasChildNodes()){
        container.remove();
        goalsPara.classList.remove("errNoGoals")
        goalsPara.innerText = `Complete the all goals`
        aboutGoals.innerText = `Today Have ${number - 1} Goals.`;
    }else{
        if(input.value.length === 0){
            container.classList.add("error");
        }
        goalsPara.innerText = `404 Goals not found!`
        goalsPara.classList.add("errNoGoals")
    }
    let checkBox = document.querySelectorAll(".checkBox");
    checkBox.forEach( el => el.classList.add("visible"));
})
// about goals content /////////
console.log(content.style.height);
// delete button funcionality//
delButton.addEventListener("click", (e) =>{
    if(content.hasChildNodes()){
        e.stopPropagation();
        let popUp = document.createElement("div");
        let popUpContent = document.createElement("div");
        let div = document.createElement("div");
        let cencleBtn = document.createElement("button");
        let okayBtn = document.createElement("button");
        cencleBtn.innerText = `No`;
        okayBtn.innerText = `Yes`
        popUp.classList.add("popUp");
        popUpContent.classList.add("popUpContent")
        body.appendChild(popUp);
        popUp.appendChild(popUpContent);
        popUpContent.innerHTML = `
            <p>Do you want delete this?</p>
        `
        popUpContent.appendChild(div);
        div.appendChild(cencleBtn);
        div.appendChild(okayBtn);
        cencleBtn.addEventListener("click", (e) =>{
            e.stopPropagation();
            popUp.remove();
        })
        okayBtn.addEventListener("click", (e) =>{
            e.stopPropagation();
            aboutGoals.innerHTML = ``;
            content.innerHTML = ``;
            popUp.remove();
            body.insertBefore(container, container.previousElementSibling)
        })
    }else{
        goalsPara.innerText = `404 Goals not found!`;
        goalsPara.classList.add("errNoGoals");
    }
})