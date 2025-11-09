let box = document.querySelector(".box");
setInterval((e) =>{
    let div = document.createElement("div");
    box.appendChild(div);
    div.classList.add("div");
    setTimeout((e) =>{
        if(box.firstChild){
            box.removeChild(box.firstChild);
        }
    },1000)
},200)