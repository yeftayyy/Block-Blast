const player = document.getElementById('player');
const gameContainer = document.getElementById('gameContainer');
const leftControl = document.getElementById('leftControl');
const rightControl = document.getElementById('rightControl');
let playerPosition = gameContainer.clienwidth / 2 - 25;
let score = 0;

document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' && playerPosition > 50) {
        playerPosition -= 20;
    } else if (event.key === 'ArrowRight'
        && playerPosition <  gameContainer.clientWidth - 50) {
        playerPosition += 20;    
    }
    player.style.left = playerPosition + 'px';       
});

leftControl.addEventListener('click', function() {
    if ( playerPosition > 50 ) {
        playerPosition -= 20
    }
    player.style.left = playerPosition + 'px';
})

rightControl.addEventListener('click', function() {
    if ( playerPosition < gameContainer.clientWidth - 50 ) {
        playerPosition += 20
    }
    player.style.left = playerPosition + 'px';
})

function createObastacle() {
    const obstacle = document.createElement('div');
    obstacle.classList.add('obstacle');
    obstacle.style.left = Math.random() * (gameContainer.clientWidth - 30) + 'px';
    gameContainer.appendChild(obstacle);
    moveObstacle(obstacle);
}