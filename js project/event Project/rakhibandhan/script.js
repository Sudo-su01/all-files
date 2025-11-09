const gift = document.querySelector(".gift");
const sky = document.querySelector(".container");
let cap = document.querySelector(".cap");
let giftBox = document.querySelector(".giftBox");
let audio = document.querySelector("#audio");
let btn = document.querySelector(".btn")
const playFunc = () =>{
    cap.classList.remove("open");
    void cap.offsetWidth;
    cap.classList.add("open");
    const rect = gift.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top;
    setTimeout(() =>{
        let stopLoop = setInterval(() =>{
            for (let i = 0; i < 500; i++) {
                const particle = document.createElement('div');
                particle.classList.add('fountain-particle');
                particle.style.left = `${x}px`;
                particle.style.top = `${y}px`;
                const angle = -90 + (Math.random() * 60 - 30); // -120° to -60°
                const rad = angle * (Math.PI / 150);
                const distance = Math.random() * 1000 + 100;
                const dx = Math.cos(rad) * distance;
                const dy = Math.sin(rad) * distance;
                particle.style.setProperty('--dx', `${dx}px`);
                particle.style.setProperty('--dy', `${dy}px`);
                let returnValue = getRandomColor();
                particle.style.backgroundColor = returnValue;
                particle.style.boxShadow =  `0 0 15px 2px ${returnValue}`;
                sky.appendChild(particle);
                // after going up, fall down
                setTimeout(() => {
                    particle.classList.add('fall');
                }, 950);
                // remove after animation ends
                setTimeout(() => {
                    particle.remove();
                    clearInterval(stopLoop);
                },2900);
            }
        },800)
        audio.play();
    },1000);
    setTimeout(() =>{
        cap.classList.remove("open");
    }, 20000)
};
giftBox.addEventListener("click",() => {
    playFunc()
})

setTimeout(() =>{
    playFunc()
}, 500)
audio.muted = false;
audio.play();
function getRandomColor() {
    const colors = ['red', 'yellow', 'cyan', 'magenta', 'orange', 'lime', 'white'];
    return colors[Math.floor(Math.random() * colors.length)];
}
btn.addEventListener("click", () =>{
    playFunc();
})