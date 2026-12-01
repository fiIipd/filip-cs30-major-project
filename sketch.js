// Project Title
// Your Name
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

let kitchen = 
[[1,1,1,5,1,1,1],
[1,0,0,0,0,0,1],
[1,0,0,0,0,0,1],
[2,0,0,0,0,0,4],
[1,0,0,0,0,0,1],
[1,0,0,0,0,0,1],
[1,1,1,3,1,1,1]];

const TILE_DIMENSIONS = kitchen.length;

let chef = {
  x: 400,
  y: 400,
  size: 50,
  speed: 5,
};
let squareSize;
let inWall;
let chefColor = 'red';
let whatText = "test";
let whatTile;
async function setup() {
  createCanvas(windowWidth, windowHeight);
  squareSize = min(width,height)/TILE_DIMENSIONS;
}

function draw() {
  background(220);
  textSize(30);
  text(whatText, width/2, height/2);
  displayKitchen();
  displayChef();
  checkCollisions();
  moveChef();
}

function displayKitchen(){
  for (let y = 0; y < kitchen.length; y++){
    for (let x = 0; x < kitchen[y].length; x++){
      if (kitchen[y][x] === 1){
        fill('grey');
      }
      if (kitchen[y][x] === 0){
        fill('white');
      }
      if (kitchen[y][x] === 2){
        fill('yellow');
      }
      if (kitchen[y][x] === 3){
        fill('brown');
      }
      if (kitchen[y][x] === 4){
        fill('blue');
      }
      if (kitchen[y][x] === 5){
        fill('black');
      }                 
      square(x*squareSize,y*squareSize,squareSize);
    }
  }
}    

function displayChef(){
  if (inWall){
    fill('blue');
  }
  fill(chefColor);
  circle(chef.x,chef.y,chef.size);
}

function moveChef(){
  if (keyIsDown('a')){
    chef.x -= chef.speed;
  }
  if (keyIsDown('d')){
    chef.x += chef.speed;
  }
  if (keyIsDown('w')){
    chef.y -= chef.speed;
  }
  if (keyIsDown('s')){
    chef.y += chef.speed;
  }
}

function checkCollisions(){
  let x = Math.floor(chef.x/squareSize);
  let y = Math.floor(chef.y/squareSize);
  

  if (kitchen[y][x] === 2){//Fries
    console.log('fries');
    whatTile = 'fries';
  }
  if (kitchen[y][x] === 3){//cutting
    console.log('cutting');
    whatTile = 'cutting';
  }
  if (kitchen[y][x] === 4){
    console.log('sink');
    whatTile = 'sink';
  }
  if (kitchen[y][x] === 5){
    console.log('grill');
    whatTile = 'grill';
  }    
  // inWall = collideRectCircle(x*squareSize, y*squareSize, squareSize, squareSize, chef.x, chef.y, chef.size);
}

function keyPressed(){
  if (key === "f" && whatTile === 'fries'){
    whatText = 'fries';
  }

}