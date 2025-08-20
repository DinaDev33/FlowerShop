let text = "CAMELIA"
let i = 0;
let speed = 200;

function type() {
  if ( i < text.length) {
    document.querySelector ("#innerText").textContent += text.charAt(i);
    i++;
    setTimeout(type, speed)
  }
}
type()

const items= document.querySelectorAll ('.item');
items.forEach(item =>{
    item.addEventListener('mouseover', () => {
    removeFocus();

    item.classList.add('selected');
    })
})

removeFocus = () => {
    items.forEach(item => {
item.classList.remove ('selected');
  })
}


function openCountdown() {
  const openDate = new Date("October 30, 2025 00:00");
  const now = new Date();
  const dif = openDate - now; 

 
const msInDay = 24 * 60 * 60 * 1000; 

const displayDay = Math.floor (dif/msInDay);
document.querySelector(".days").textContent = `${displayDay }  jours!`;

if (dif <= 0){
  document.querySelector(".days").textContent = "Bienvenue dans la boutique à Gradignan!";
  document.querySelector("h3").textContent = " ";
}
else if (dif == 1){
  document.querySelector(".days").textContent = `${displayDay}  jour!`;
 }

let timerId = setInterval(openCountdown, 86400000);
clearInterval(timerId);
}

openCountdown();

 

