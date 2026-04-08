const color = document.querySelector('.color')
const box = document.querySelector('.box')

color.addEventListener('input', function(e) {
    box.style.background = e.target.value 
})