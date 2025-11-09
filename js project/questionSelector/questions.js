let addBtn = document.querySelectorAll(".add");
let openBox = document.querySelectorAll(".child");
let child2 = document.querySelectorAll(".child2");
// let button = document.querySelector("button");
// let popUpContainer = document.querySelector(".popUpContainer");
addBtn.forEach((e) =>{
    e.addEventListener("click", (e) =>{
        e.stopPropagation();
        let value = e.currentTarget.parentElement.parentElement;
        let child = e.currentTarget.parentElement.nextElementSibling;
        if(value.classList.contains("open")){
            value.classList.remove("open");
        }else{
            openBox.forEach((el) =>{
                el.classList.remove("open");
            })
            value.classList.toggle("open");
        }
        if(child.classList.contains("block-dis")){
            child.classList.remove("block-dis")
        }else{
            child2.forEach((el) =>{
                el.classList.remove("block-dis");
            })
            setTimeout(() =>{
                child.classList.toggle("block-dis");
            }, 350)
        }
    })
})
// button.addEventListener("click", (e) =>{
//     e.stopPropagation();
//     let container = document.createElement("div");
//     let childDiv = document.createElement("div");
//     let para = document.createElement("p");
//     let colorPara = document.createElement("p");
//     container.classList.add("popUp");
//     childDiv.classList.add("pogress");
//     colorPara.classList.add("color");
//     popUpContainer.appendChild(container);
//     container.appendChild(childDiv);
//     container.appendChild(para)
//     childDiv.appendChild(colorPara);
//     para.innerText = "Don't click";
//     setTimeout(() =>{
//         container.remove();
//     }, 5000)
// })
