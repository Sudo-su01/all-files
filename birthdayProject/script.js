let container = document.querySelector('.container');
const creatFunc = () =>{
  const balloon = document.createElement('p');
  balloon.classList.add('balloon');
  // Random color
  // balloon.style.backgroundColor = `hsl(${Math.random() * 560}, 100%, 50%)`;
  balloon.style.background = `linear-gradient(45deg, hsl(${Math.random() * 560}, 100%, 50%), hsl(${Math.random() * 560}, 100%, 50%))`;
  // Random position
  balloon.style.left = Math.random() * 100 + 'vw';
  // Random size
  const size = 20 + Math.random() * 35;
  balloon.style.width = size + 'px';
  balloon.style.height = size * 1.8 + 'px';
  // Random duration
  const duration = 4 + Math.random() * 4;
  balloon.style.animationDuration = duration + 's';
  container.appendChild(balloon);
  // Remove balloon after animation ends
  setTimeout(() => {
    balloon.remove();
  }, duration * 2000);
}
// Create balloons continuously
let time = setInterval(creatFunc, 40);
// Stop creating balloons after 30 seconds
setTimeout(() => {
  clearInterval(time);
}, 2000);
let morebtn = document.querySelector(".btn");
morebtn.addEventListener("click", () =>{
  let time = setInterval(creatFunc, 70);
  // Stop creating balloons after 30 seconds
  setTimeout(() => {
    clearInterval(time);
  }, 2000);
})