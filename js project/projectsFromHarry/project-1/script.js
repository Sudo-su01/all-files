let infoButton = document.querySelector(".info");
let songItems = document.querySelector(".songIteams");
let container = document.querySelector(".container");
let backBtn = document.querySelector(".back");

// window showing
infoButton.addEventListener("click", ()=>{
    songItems.classList.add("active");
});
backBtn.addEventListener("click", ()=>{
    songItems.classList.remove("active");
});

// play pause for incon change
let icons = document.querySelectorAll(".fa-circle-play");
icons.forEach((icon) =>{
    icon.addEventListener("click", (e) =>{
        if(e.target.classList.contains("fa-circle-play")){
            e.target.classList.replace("fa-circle-play", "fa-circle-pause");
        }else if(e.target.classList.contains("fa-circle-pause")){
            e.target.classList.replace("fa-circle-pause", "fa-circle-play");
        }
    })
})