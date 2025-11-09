const allData = {
    name:[
        "Thomas Shalby", "Cilient Marphy", "Danieal Farse", "Manab Jhosy", "Susan Pirter", "Shofiya Kiter", "Taber Tine", "Fiser Mark"
    ],
    catagory:[
        "Data Scientist", "Software Developer", "UI/UX Disigner", "Web Developer", "Bug Hunter", "Python Developer", "software Engineer","Cyber Security"
    ],
    about:[
        "OMG, this app is, like, actually intuitive.  No joke. I'm usually technologically challenged like, still figuring out TikTok, but I built a whole page in, like, minutes. Totally rad.Seriously minimalist. Like, Marie Kondo would approve.",

        "Seriously minimalist.  Like, Marie Kondo would approve. It does what it says, nothing extra, no bloat.  Perfect for my tiny business. Plus, the color scheme is on point.Appeals to a design-conscious audience, highlighting the clean interface.",

        "Okay, so it's basic, but it WORKS.  Finally, a simple way to track my inventory without a spreadsheet nightmare. No glitches, no lag, just gets the job done. winning Perfect for my tiny business. Plus, the color scheme is on point.",

        "I'm baby meggings twee health foth +1. Bicycle rights tumeric chartreuse before they sold out chambary pop-up. Shaman humblebrag pickled colorigh book salvia hoodie, cold-pressed four dollar toast everyday carry",

        "Setting up the contact form was easier than ordering takeout. Seriously. And it actually looks good on my site, unlike some of the clunky plugins I've tried. Major props! Highlighting the clean interface and efficiency.",

        "This app is so basic, it's practically paleo. But that's what I love! No fuss, no muss, just the raw essentials. My workflow is now officially bulletproof, cold-pressed four dollar toast everyday carry",

        "OMG, this app is, like, actually intuitive. No joke. I'm usually technologically challenged (like, still figuring out TikTok), but I built a whole page in, like, minutes. Totally rad. I'm baby meggings twee health foth +1.",

        "Seriously minimalist. Like, Marie Kondo would approve. It does what it says, nothing extra, no bloat. Perfect for my tiny business. Plus, the color scheme is on point. cold-pressed four dollar toast everyday carry."
    ],
    img:[
        "https://images.generated.photos/MhM8PLsPm5nu-fZeFrVxo41a6YdxK4b4qD-caC6T8OU/rs:fit:256:256/czM6Ly9pY29uczgu/Z3Bob3Rvcy1wcm9k/LnBob3Rvcy92M18w/NDUzMDMzLmpwZw.jpg",

        "https://images.generated.photos/bQRglh5kj-SvfYQE2D4k0K5H0Od8xSUCrILFtPqAHoM/rs:fit:256:256/czM6Ly9pY29uczgu/Z3Bob3Rvcy1wcm9k/LnBob3Rvcy92M18w/MTA0NDA4LmpwZw.jpg",

        "https://images.generated.photos/-zjI21TA7IKXl-FTt2Vg9gbZAW89i0F-NkaqOLmxXFw/rs:fit:256:256/czM6Ly9pY29uczgu/Z3Bob3Rvcy1wcm9k/LnBob3Rvcy92M18w/MTE2NzY4LmpwZw.jpg",

        "https://images.generated.photos/Z9tbjjPVUVuBP5R0wYxOwhplq1ZNa3jThQ3EQjfh4lY/rs:fit:256:256/czM6Ly9pY29uczgu/Z3Bob3Rvcy1wcm9k/LnBob3Rvcy92M18w/MjkwMTU4LmpwZw.jpg",

        "https://images.generated.photos/hjnKBPsPqDEn-2lt8ebDL9ZuENBY0wboXADxV9cP7UU/rs:fit:256:256/czM6Ly9pY29uczgu/Z3Bob3Rvcy1wcm9k/LnBob3Rvcy92M18w/NDUyNTQxLmpwZw.jpg",

        "https://images.generated.photos/WP7z7wcK9jV1erHjVJ0yCZVICeSU0a1eNCX-t-6wIBA/rs:fit:256:256/czM6Ly9pY29uczgu/Z3Bob3Rvcy1wcm9k/LnBob3Rvcy92M18w/MTgwNDEwLmpwZw.jpg",

        "https://images.generated.photos/1zt-Lw23Phdy1H2m9ZGPbhRsDdKGpQj-rpPyMnBU_-U/rs:fit:256:256/czM6Ly9pY29uczgu/Z3Bob3Rvcy1wcm9k/LnBob3Rvcy92M18w/NDE1NzMzLmpwZw.jpg",

        "https://images.generated.photos/rJAUHO0BIo3HPTZHmRquIELKHzFv9aGQVup9gAcohas/rs:fit:256:256/czM6Ly9pY29uczgu/Z3Bob3Rvcy1wcm9k/LnBob3Rvcy92M18w/MDI0NDIxLmpwZw.jpg"
    ]
}
let userName = document.querySelector("#name");
let catagori = document.querySelector("#catagori");
let about = document.querySelector("#about");
let btnPre = document.querySelector(".btnPre");
let btnNext = document.querySelector(".btnNext");
let btnAuto = document.querySelector(".auto");
let img = document.querySelector(".img");
let score = 0;
let random;

userName.innerText = `${allData["name"][score]}`;
catagori.innerText = `${allData["catagory"][score]}`;
about.innerText = `${allData["about"][score]}`;
img.setAttribute("src", `${allData["img"][score]}`);

btnNext.addEventListener("click", (e) =>{
    e.stopPropagation();
    score++;
    img.setAttribute("src", `${allData["img"][score]}`);
    userName.innerText = `${allData["name"][score]}`;
    catagori.innerText = `${allData["catagory"][score]}`;
    about.innerText = `${allData["about"][score]}`;
    if(score >= `${allData["name"].length}`){
        score = 0;
        img.setAttribute("src", `${allData["img"][score]}`);
        userName.innerText = `${allData["name"][score]}`;
        catagori.innerText = `${allData["catagory"][score]}`;
        about.innerText = `${allData["about"][score]}`;
    }
})
btnPre.addEventListener("click", (e) =>{
    e.stopPropagation();
    score--;
    img.setAttribute("src", `${allData["img"][score]}`);
    userName.innerText = `${allData["name"][score]}`;
    catagori.innerText = `${allData["catagory"][score]}`;
    about.innerText = `${allData["about"][score]}`;
    if(score < 0){
        score = `${allData["name"].length - 1}`;
        img.setAttribute("src", `${allData["img"][score]}`);
        userName.innerText = `${allData["name"][score]}`;
        catagori.innerText = `${allData["catagory"][score]}`;
        about.innerText = `${allData["about"][score]}`;
    }
})
btnAuto.addEventListener("click", (e) =>{
    e.stopPropagation();
    random = Math.floor(Math.random() * `${allData["name"].length}`);
    img.setAttribute("src", `${allData["img"][random]}`);
    userName.innerText = `${allData["name"][random]}`;
    catagori.innerText = `${allData["catagory"][random]}`;
    about.innerText = `${allData["about"][random]}`;
})