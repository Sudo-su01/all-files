let faSolid = document.querySelector(".fa-solid");
let password = document.querySelector(".password");
let inputs = document.querySelectorAll("input");
let btn = document.querySelector(".btn");
faSolid.addEventListener("click", (e) =>{
    e.stopPropagation();
    if(password.getAttribute("type") === "password"){
        password.setAttribute("type", "text");
        faSolid.classList.remove("fa-eye-slash");
        faSolid.classList.add("fa-eye");
    }else{
        password.setAttribute("type", "password");
        faSolid.classList.remove("fa-eye");
        faSolid.classList.add("fa-eye-slash");
    }
});
// showing error message////////////
btn.addEventListener("click", (e) =>{
    e.stopPropagation();
    inputs.forEach((inpu) => {
        let value = inpu.value;
        if(value === ``){
            inpu.classList.add("error");
        }else{
            inpu.classList.remove("error");
        }
        console.log(value);
    });
});

inputs.forEach((input) => {
    input.addEventListener("input", (el) => {
        if(el.target.value){
            input.classList.remove("error");
            btn.setAttribute("type", "submit");

        }else{
            input.classList.add("error");
            btn.setAttribute("type", "button");
        }
    });
});