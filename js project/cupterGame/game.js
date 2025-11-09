let container = document.querySelector(".container");
let buttons = document.querySelectorAll(".button");
let topFan = document.querySelector(".topFan");
let endFan = document.querySelector(".endFan");
let direction = document.querySelectorAll(".dirBtn");

buttons.forEach((e) =>{
    e.addEventListener("click", (el) =>{
        el.stopPropagation();
        let target = el.currentTarget;
        if(target === buttons[0]){
            topFan.classList.toggle("start");
            endFan.classList.toggle("start")
            container.classList.remove("start")
            container.classList.remove("left");
            container.classList.remove("right");
        }
        else if(target === buttons[1] && endFan.classList.contains("start")){
            container.classList.remove("down")
            container.classList.add("start")
            container.classList.remove("animate")
        }else if(target === buttons [2] && container.classList.contains("start")){
            container.classList.remove("start");
            container.classList.remove("left");
            container.classList.remove("right");
            container.classList.toggle("down")
            container.classList.add("animate")
        }
            
    })
})

direction.forEach((e) =>{
    e.addEventListener("click", (el) =>{
        el.stopPropagation();
        let target = el.currentTarget;
        if(target === direction[0]){

        }else if(target === direction[1] && container.classList.contains("start")){
            // alert("hello");
            if(container.classList.contains("left")){
                container.classList.remove("left");
            }else{
                container.classList.toggle("right");
            }
        }else if(target === direction[2] && container.classList.contains("start")){
            if(container.classList.contains("right")){
                container.classList.remove("right");
            }else{
                container.classList.toggle("left");
            }
        }else if(target === direction[3]){

        }
    })
})