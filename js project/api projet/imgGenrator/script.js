// const accessKey = "ZKkZ1qDOeiyPMOIOUA4I7fHopsNUpfvXpJ4LstSb8E0";
// let inoputFild = document.querySelector("#search");
// let btn = document.querySelector("#btn");
// let moreBtn = document.querySelector(".moreBtn");
// let container = document.querySelector(".container");
// let page = 1;
// try{
//     const fatchingFunc = async (inputValue, pageNum) => {
//         const url = `https://api.unsplash.com/search/photos?query=${inputValue}&per_page=30&page=${pageNum}&client_id=${accessKey}`;
//         const response = await fetch(url);
//         const data = await response.json();
//         setData(data);
//     }
//     moreBtn.addEventListener("click", (e) =>{
//         e.stopPropagation();
//         e.preventDefault();
//         let inputValue = inoputFild.value;
//         page++;
//         if (inputValue === "") {
//             alert("Please enter a search iteam");
//         }else{
//             fatchingFunc(inputValue, page);
//         }
//     });
//     btn.addEventListener("click", (e) =>{
//         e.stopPropagation();
//         e.preventDefault();
//         let inputValue = inoputFild.value;
//         if (inputValue === "") {
//             alert("Please enter a search iteam");
//         }else{
//             fatchingFunc(inputValue, page);
//         }
//         container.innerHTML = ``;
//     })
// }catch{
//     container.innerHTML = ``;
//     let h1 = document.createElement("h1");
//     h1.innerText = `This is the end...!`;
//     h1.classList.add("errorMessage");
//     container.appendChild(h1);

// }
// const setData = (data) => {
//     data.results.forEach(element => {
//         let imgDiv = document.createElement("div");
//         imgDiv.classList.add("imgDiv");
//         imgDiv.innerHTML = `<img class="img" src="${element.urls.regular}" alt="${element.alt_description}">`;     
//         container.appendChild(imgDiv);
//     });
// }

// // container.addEventListener("click", (e) =>{
// //     e.stopPropagation();
// //     if(e.target.classList.imgDiv){
// //         let layer = document.createElement("div");
// //         layer.classList.add("layer");
// //         container.appendChild(layer);
// //         let img = document.createElement("img");
// //         img.classList.add("img");
// //         layer.appendChild(img);
// //     }
// // // });
const accessKey = "ZKkZ1qDOeiyPMOIOUA4I7fHopsNUpfvXpJ4LstSb8E0";
let inoputFild = document.querySelector("#search");
let btn = document.querySelector("#btn");
let moreBtn = document.querySelector(".moreBtn");
let container = document.querySelector(".container");
let page = 1;
try{
    const fatchingFunc = async (inputValue, pageNum) => {
        const url = `https://api.unsplash.com/search/photos?query=${inputValue}&per_page=30&page=${pageNum}&client_id=${accessKey}`;
        const response = await fetch(url);
        const data = await response.json();
        setData(data);
    }
    moreBtn.addEventListener("click", (e) =>{
        e.stopPropagation();
        e.preventDefault();
        let inputValue = inoputFild.value;
        page++;
        if (inputValue === "") {
            alert("Please enter a search iteam");
        }else{
            fatchingFunc(inputValue, page);
        }
    });
    btn.addEventListener("click", (e) =>{
        e.stopPropagation();
        e.preventDefault();
        let inputValue = inoputFild.value;
        if (inputValue === "") {
            alert("Please enter a search iteam");
        }else{
            fatchingFunc(inputValue, page);
        }
        container.innerHTML = ``;
    })
}catch{
    container.innerHTML = ``;
    let h1 = document.createElement("h1");
    h1.innerText = `This is the end...!`;
    h1.classList.add("errorMessage");
    container.appendChild(h1);

}
const setData = (data) => {
    data.results.forEach(element => {
        let imgDiv = document.createElement("div");
        imgDiv.classList.add("imgDiv");
        imgDiv.innerHTML = `<img class="img" src="${element.urls.regular}" alt="${element.alt_description}">`; 
        setTimeout(() => {    
            container.appendChild(imgDiv);
        }, 3000);
    });
}

// container.addEventListener("click", (e) =>{
//     e.stopPropagation();
//     if(e.target.classList.imgDiv){
//         let layer = document.createElement("div");
//         layer.classList.add("layer");
//         container.appendChild(layer);
//         let img = document.createElement("img");
//         img.classList.add("img");
//         layer.appendChild(img);
//     }
// // });