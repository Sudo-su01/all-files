let searchbar = document.querySelector("#searchbar");
let button = document.querySelector("button");
let container = document.querySelector("#container");
let body = document.querySelector("body");
// send request//////////
const request = async(data) =>{
    try{
        container.innerHTML = "";
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${data}`);
        const resData = await res.json();
        resData.meals.forEach((e)=> {
            let div = document.createElement("div");
            div.classList.add("iteam");
            div.innerHTML = `
            <div class="box">
            <img src="${e.strMealThumb || "https://www.themealdb.com/images/media/meals/mlchx21564916997.jpg"}" class= "img">
                <h2>${e.strMeal}</h2>
                <p>${e.strArea} Dish</p>
            </div>
            `;
            container.appendChild(div);
            buttonCreate(div,e);
            
        });
    }catch(error){
        console.log(`somehing went wrong${error.message}`);
    }
}
const nextrequest = async(data) =>{
    try{
    container.innerHTML = "";
    const nextRes = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${data}`);
    const nexResData = await nextRes.json();
    nexResData.drinks.forEach((e)=> {
        let div = document.createElement("div");
            div.classList.add("iteam");
            div.innerHTML = `
            <div class="box">
                <img src="${e.strDrinkThumb}" class= "img">
                <h2>${e.strDrink}</h2>
                <p>${e.strAlcoholic} type</p>
                </div>
                `;
                container.appendChild(div);
                buttonCreate(div,e);
            });
    }catch(error){
        console.log(`somehing went wrong${error.message}`);
    }
}
// search iteam from input fild/////////////
button.addEventListener("click", (e) =>{
    e.stopPropagation();
    e.preventDefault();
    let value = searchbar.value.trim();
    localStorage.setItem("data",`${value}`)
    request(value);
    nextrequest(value);
})
// see details when click view more buton///////
const buttonCreate = (e,meal)=>{
    let btn = document.createElement("button");
    btn.innerHTML = "View more";
    e.appendChild(btn);
    btn.classList.add("btn");
    click(btn,meal);
}
// set material//////////
const resourceList = (meal) =>{
    let list ="";
    for(let c = 1; c <= 20; c++){
        let strIngredient = meal[`strIngredient${c}`];
        if(strIngredient){
            let mesurment = meal[`strMeasure${c}`];
            list += `<li>${ c}. ${strIngredient} ${mesurment}</li>`
        }else{
            break;
        }
    }
    return list;
}
// view deais when click view more button////////////////
const click = (e,meal) =>{
    e.addEventListener("click", (el) =>{
        el.stopPropagation();
        el.preventDefault();
        let newpage = document.createElement("div");
        let background = document.createElement("div");
        body.appendChild(background);
        background.appendChild(newpage);
        newpage.classList.add("newpage");
        background.classList.add("background");
        // youtube video//////////////////
        let video = meal.strYoutube;        
        let isPresent = "abailable";
        if(!video){
            isPresent = "Not abailable";
            video = "#";
        }
        // set data//////////////
        if(meal.strDrink){
            newpage.innerHTML =`
            <div class="imageDiv">
                <img src="${meal.strDrinkThumb}">
                <p>${meal.strDrink}</p>
            </div>
            <div class="details">
                <p>Name: <span>${meal.strDrink}</span></p>
                <p>Type: <span>${meal.strAlcoholic} type</span></p>
                <p>Catagory: <span>${meal.strCategory}</span></p>
                <p>Instructions: <span>${meal.strInstructions}</span></p>
                <p>Resource:
                    ${resourceList(meal)}
                </p>
                <a href="${video}">YouTube video:</a> <span>${isPresent}</span>
            </div>
        `
        }else if(meal.strMeal){
            newpage.innerHTML =`
            <div class="imageDiv">
                <img src="${meal.strMealThumb}">
                <p>${meal.strMeal}</p>
            </div>
            <div class="details">
                <p>Name: <span>${meal.strMeal}</span></p>
                <p>Type: <span>${meal.strArea} Dish</span></p>
                <p>Catagory: <span>${meal.strCategory}</span></p>
                <p>Resource:
                    ${resourceList(meal)}
                </p>
                <a href="${video}">YouTube video:</a> <span>${isPresent}</span>
            </div>
        `
        }
        // close details cart/////////
        let closeBtn = document.createElement("button");
        newpage.appendChild(closeBtn);
        closeBtn.innerHTML = `<p>&#x2715;</p>`
        closeBtn.classList.add("closeBtn");
        closeBtn.addEventListener("click", (e) =>{
            newpage.style.display = "none";
            background.classList.add("block");
        })
    })
    
}
// restore data when reback same page///////////
document.addEventListener("DOMContentLoaded", () =>{
    let saveData = sessionStorage.getItem("allData");
    if(saveData){
        container.innerHTML = saveData;
    }else{
        let data = localStorage.getItem("data");
        request(data);
        nextrequest(data);
    }
})

// thumnail image///////////////////
let thumImg = document.querySelector(".thumImg");
const imgObj = [
    "thumPhoto/drinkhum2.jpg",
    "thumPhoto/racipeThum1.jpg",
    "thumPhoto/drinkThum1.jpg",
    "thumPhoto/racipeThum2.jpg",
    "thumPhoto/drinkThum3.jpg",
    "thumPhoto/racipeThum3.jpg",
    "thumPhoto/drinkThum4.jpg",
    "thumPhoto/racipeThun4.jpg",
    "thumPhoto/drinkThum5.jpg",
    "thumPhoto/racipeThum5.jpg",
    "thumPhoto/drinkThum6.jpg",
];
let index = 0;
setInterval(() =>{
    index = (index + 1) % imgObj.length;
    thumImg.src = imgObj[index];
},9000);

// bydefoult Iteams 
