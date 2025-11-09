let checkBox = document.querySelector('#checkbox');
let inputfild = document.querySelector('#passwordFild');
let button = document.querySelector('#btn');
let inputs = document.querySelectorAll('.input');
let logo = document.querySelector('.logo');
let label = document.querySelectorAll(".label");
checkBox.addEventListener("click", () => {
    // alert("Checkbox clicked!");
    inputfild.setAttribute("type", checkBox.checked ? "text" : "password");
});
button.addEventListener("click", (e) => {
    e.preventDefault();
    let inputValue;
    inputs.forEach((input) => {
        inputValue = input.value.trim();
        if (!inputValue) {
            input.classList.remove("error");
            void input.offsetWidth; // Trigger reflow to reset animation
            input.classList.add("error");
            logo.classList.remove("errorMes");
            void logo.offsetWidth; // Trigger reflow to reset animation
            logo.classList.add("errorMes");
        } else {
            input.classList.remove("error");
            input.value = "";
        }
    });
});
inputs.forEach((input) => {
    input.addEventListener("input", () => {
        if (input.value) {
            input.classList.remove("error");
            logo.classList.remove("errorMes");
        } else {
            input.classList.remove("error");
            void input.offsetWidth; // Trigger reflow to reset animation
            input.classList.add("error");
            // logo.classList.add("errorMes");
        }
    });
});
// document.querySelector('#forget').addEventListener("click", (e) => {
let color = ["rgba(111, 0, 255, 1)", "rgba(136, 255, 0, 1)", "#0f0", "#ff0", "#f0f", "#0ff"];
setInterval(() => {
    let randomColor = color[Math.floor(Math.random() * color.length)];
    document.querySelectorAll('.circle').forEach((circle) => {
        circle.style.borderColor = randomColor;
        circle.style.boxShadow = `0 0 10px ${randomColor}`;
    });
    logo.style.color = randomColor;
    logo.style.boxShadow = `0 0 5px ${randomColor}`;
    logo.style.border = `1px solid ${randomColor}`;
    inputs.forEach((input) => {
        input.style.borderColor = randomColor;
        input.style.boxShadow = `0 0 5px ${randomColor}`;
    });
    button.style.backgroundColor = randomColor;
    button.style.boxShadow = `0 0 5px ${randomColor}`;
    button.style.borderColor = randomColor;
    checkBox.style.border = `1px solid ${randomColor}`
    checkBox.style.color = `${randomColor}`
    document.querySelector(".signUp").style.color = `${randomColor}`
    let forget = document.querySelector("#forget");
    forget.addEventListener("mouseenter", () =>{
        forget.style.color = `${randomColor}`
        forget.classList.add("color")
    })
    forget.addEventListener("mouseleave", () =>{
        forget.classList.remove("color")
        forget.style.color = `rgba(255, 255, 255, 0.76)`
    })
    if(forget.classList.contains("color")){
        forget.style.color = `${randomColor}`
    }
}, 2000);
