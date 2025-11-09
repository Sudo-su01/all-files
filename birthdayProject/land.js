let casomBtn = document.getElementById("costomize");
let costomContainer = document.querySelector("#costomContainer");
let closbtn = document.querySelector(".closeIcon p");
casomBtn.addEventListener("click", () => {
    costomContainer.classList.add("active");
});
closbtn.addEventListener("click", () => {
    costomContainer.classList.remove("active");
});
let cutBtn = document.querySelector(".cuttingBtn");
cutBtn.addEventListener("click", () => {
    window.location.href = "cakeCutting.html";
});