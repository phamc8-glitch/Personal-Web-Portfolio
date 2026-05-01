const newLink = document.createElement('a');
newLink.href = 'https://github.com/phamc8-glitch';
newLink.textContent = 'Github';
document.body.appendChild(newLink);

// Modification: Time
let clock = document.querySelector('.containers')

function getCurrentTime(){
  let date = new Date()
  return date.toLocaleTimeString()
}

clock.innerHTML = getCurrentTime()