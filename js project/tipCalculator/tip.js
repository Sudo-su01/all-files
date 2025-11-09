let input = document.querySelectorAll("input");
let button = document.querySelector("button");
let clearBtn = document.querySelector(".clear");
let totalValue = document.querySelector(".totalValue");
let amount;
let parsentage;
let rasult;
input[0].addEventListener("input", (e) =>{
    // console.log(e.target.value);
    amount = parseInt(e.target.value);
})
input[1].addEventListener("input", (e) =>{
    parsentage = parseInt(e.target.value)
})
button.addEventListener("click", (e) =>{
    e.stopPropagation();
    rasult = Math.floor((amount * parsentage) / 100 + amount);
    totalValue.innerHTML =`₹${rasult}.00`;
    input.forEach((e) =>{
        let value = e.value;
        if(!value){
            totalValue.innerHTML = "Error";
            totalValue.classList.add("errColor");
            e.classList.add("errMessage");
        }else{
            totalValue.classList.remove("errColor")
        }
    })
})
// for clear input fild and value and remove error message///
clearBtn.addEventListener("click", (e) =>{
    e.stopPropagation();
    input.forEach((e) =>{
        e.value = "";
        e.classList.remove("errMessage");
    })
    totalValue.innerHTML = "";
})
input.forEach((e) =>{
    e.addEventListener("input", (el) =>{
        if(!el.target.value){
            e.classList.add("errMessage");
        }else{
            e.classList.remove("errMessage");
        }
    })
})