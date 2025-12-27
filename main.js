import Bird from "./bird.js";
import Obstacles from "./obstacle.js";

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
function resizeCanvas(){
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const gap = 100
let bird = new Bird();
let gameStarted = false;
let gameStopped = false
let score = 0;
let hightest  = 0; 

const walls = [];
const wallSpace = 400
for(let i = 0;i<5;i++){
    createWalls(canvas.width+i * wallSpace)
}
setInterval(function () {
  bird.imageIndex++;
  if (bird.imageIndex > 1) {
    bird.imageIndex = 0;
  }
}, 100);
function resetGame(){
    score = 0;
    bird.velocity = 0;
    bird.position.y = 200
    walls.length = 0;
    for(let i = 0;i<4;i++){
        createWalls(canvas.width + i * wallSpace);
    }
     gameStopped = false;
    gameStarted = false;
}
function createWalls(x){
    let topWall = new Obstacles(x);
    let h= Math.floor(Math.random()* (350-50) + 50)
    topWall.size.height = h;
    
    let bottomWall = new Obstacles(x)
    bottomWall.position.y = h + gap;
    bottomWall.size.height = canvas.height-(h+gap);

    walls.push({topWall,bottomWall,pipePassed:false});
}

function drawScore(){
    ctx.beginPath();
    ctx.rect(0,0,100,40);
    ctx.fillStyle = "white"
    ctx.fill();
    ctx.beginPath();
    ctx.rect(1200,0,150,40);
    ctx.fillStyle = "white"
    ctx.fill();

     ctx.fillStyle = "black";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 10, 26);
     ctx.fillStyle = "black";
    ctx.font = "20px Arial";
    ctx.fillText("Highscore: " + hightest, 1210, 26);
}

function drawGameOver(){
    ctx.fillStyle = "black";
    ctx.font = "30px Arial";
    ctx.fillText("Game Over Bro - press space to restart", canvas.width/2 - 220, canvas.height/2);
}
document.addEventListener("keydown", e => {
    if (e.code === "Space"){
        if(!gameStarted){
            gameStarted = true;
        }
        else if(gameStopped){
            resetGame();
            gameStarted = true;
        }
    }
});

function collision(){
    for(let i = 0;i<walls.length;i++){

        if(bird.right > walls[i].topWall.left && 
            bird.left < walls[i].topWall.right &&
            bird.bottom >walls[i].topWall.top &&
            bird.top < walls[i].topWall.bottom
        ){
            gameStopped=true
        }
        if(bird.right > walls[i].bottomWall.left && 
            bird.left < walls[i].bottomWall.right &&
            bird.bottom >walls[i].bottomWall.top &&
            bird.top < walls[i].bottomWall.bottom
        ){
            gameStopped=true
            console.log("COLLISION")
        }
        if(bird.bottom>canvas.height || bird.top < 0){
            gameStopped=true

        }
    }
}
function checkScore(){
    let pipe = walls[0];
    if(!pipe.pipePassed &&
        bird.left > walls[0].bottomWall.right 
    ){
        score++;
        pipe.pipePassed=true
        console.log(score)

        if(score>hightest){
            hightest = score;
        }
    }
}
function drawStartScreen(){
    ctx.fillStyle = "black";
    ctx.font = "30px Arial";
    ctx.fillText("click space key to play", canvas.width/2 - 160, canvas.height/2);

}

function gameloop(){
    requestAnimationFrame(gameloop);    
    ctx.clearRect(0,0,canvas.width,canvas.height);
    drawScore();
    if(!gameStarted){
        drawStartScreen();
        return
    }
    if (gameStopped) {
        drawGameOver();
        return;
    }
    bird.draw(ctx);
    bird.update()
    collision()
    checkScore()
    for(let i = 0;i<walls.length;i++){
        walls[i].topWall.draw(ctx)
        walls[i].topWall.update()
        walls[i].bottomWall.draw(ctx)
        walls[i].bottomWall.update()
        if(walls[0].topWall.position.x + walls[0].topWall.size.width <0){
            walls.shift();
            createWalls(walls[walls.length-1].topWall.position.x + wallSpace)
        }
    }
}
gameloop()