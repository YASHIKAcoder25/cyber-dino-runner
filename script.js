const game = document.querySelector(".game");
const dino = document.querySelector(".dino");
const restartBtn = document.querySelector(".restart");
const scoreText = document.querySelector(".score");

/* DINO */
let position = 120;
let velocity = 0;
const gravity = 0.42;

let jumping = false;
let gameOver = false;

/* SCORE */
let score = 0;

/* GAME SPEED */
let gameSpeed = 8;

/* OBSTACLES ARRAY */
let obstacles = [];

/* JUMP */
function jump(){

  if(jumping || gameOver) return;

  jumping = true;

  velocity = 13;
}

/* CONTROLS */
/* RESPONSIVE CONTROLS */
document.addEventListener("keydown", (e)=>{

  if(
    e.code === "Space" ||
    e.code === "ArrowUp"
  ){

    e.preventDefault();

    jump();
  }

});

/* CREATE OBSTACLE */
function createObstacle(type, startX){

  const obstacle =
    document.createElement("div");

  obstacle.classList.add("cactus");

  /* BIRD TYPE */
  if(type === "bird"){

    obstacle.classList.add("bird");

    obstacle.style.bottom =
      Math.random() > 0.5
      ? "250px"
      : "320px";

  }

  /* RANDOM CACTUS HEIGHT */
  if(type === "cactus"){

    obstacle.style.height =
      Math.random() * 60 + 60 + "px";
  }

  game.appendChild(obstacle);

  obstacle.style.left =
    startX + "px";

  obstacles.push({
    element: obstacle,
    x: startX
  });
}

function obstacleSpawner(){

  if(gameOver) return;

  let random = Math.random();

  let pattern;

  /* EARLY GAME */
  if(score < 100){

    if(random < 0.9){
      pattern = ["cactus"];
    }else{
      pattern = ["cactus", "cactus"];
    }

  }

  /* MID GAME */
  else if(score < 300){

    if(random < 0.6){
      pattern = ["cactus"];
    }
    else if(random < 0.9){
      pattern = ["cactus", "cactus"];
    }
    else{
      pattern = ["bird"];
    }

  }

  /* HARD GAME */
  else{

    if(random < 0.4){
      pattern = ["cactus"];
    }
    else if(random < 0.7){
      pattern = ["cactus", "cactus"];
    }
    else if(random < 0.9){
      pattern = ["bird"];
    }
    else{
      pattern = [
        "cactus",
        "cactus",
        "cactus"
      ];
    }

  }

  let startX = window.innerWidth;

  pattern.forEach((type, index)=>{

    createObstacle(
      type,
      startX + (index * 110)
    );

  });

  /* SPEED UP */
  if(gameSpeed < 25){

    gameSpeed += 0.02;

  }

  /* RANDOM SPAWN GAP */
  let spawnTime =
    Math.random() * 1200 + 900;

  /* HARDER WITH SCORE */
  spawnTime -= score * 1.5;

  if(spawnTime < 700){
    spawnTime = 700;
  }

  setTimeout(
    obstacleSpawner,
    spawnTime
  );
}

obstacleSpawner();

/* GAME LOOP */
function gameLoop(){

  if(gameOver) return;

  /* DINO PHYSICS */
  velocity -= gravity;

  position += velocity;

  if(position <= 120){
    position = 120;
    velocity = 0;
    jumping = false;
  }

  dino.style.bottom = position + "px";

  /* MOVE OBSTACLES */
  obstacles.forEach((obstacle, index)=>{

    obstacle.x -= gameSpeed;

    obstacle.element.style.left =
      obstacle.x + "px";

    /* REMOVE OFFSCREEN */
    if(obstacle.x < -100){

      obstacle.element.remove();

      obstacles.splice(index,1);

      score += 10;

      /* INCREASE DIFFICULTY */
   if(gameSpeed < 25){
  gameSpeed += 0.15;
}
    }

    /* COLLISION */
    const dinoRect =
      dino.getBoundingClientRect();

    const cactusRect =
      obstacle.element.getBoundingClientRect();

if(

  dinoRect.left + 15 < cactusRect.right &&
  dinoRect.right - 15 > cactusRect.left &&
  dinoRect.top + 10 < cactusRect.bottom &&
  dinoRect.bottom - 10 > cactusRect.top

){

      gameOver = true;

      document.body.style.filter =
        "brightness(0.7)";

      setTimeout(()=>{
        alert("GAME OVER");
      },100);
    }

  });

  /* UPDATE SCORE */
  scoreText.innerText = score
    .toString()
    .padStart(5,"0");

  requestAnimationFrame(gameLoop);
}

gameLoop();

/* RESTART */
restartBtn.addEventListener("click", ()=>{

  location.reload();

});