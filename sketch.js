// Project Title
// Your Name
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

let kitchen = 
[[1,1,1,1,1,1,1,5,1,1,1,1,1,1],
[1,0,0,0,0,0,0,0,0,0,0,0,0,1],
[1,0,0,0,0,0,0,0,0,0,0,0,0,1],
[2,0,0,0,0,0,0,0,0,0,0,0,0,4],
[1,0,0,0,0,0,0,0,0,0,0,0,0,1],
[1,0,0,0,0,0,0,0,0,0,0,0,0,1],
[1,1,1,1,1,1,1,3,1,1,1,1,1,1]];

const TILE_DIMENSIONS = kitchen.length;

let inHand = [];
let chef = {
  x: 400,
  y: 400,
  size: 50,
  speed: 7,
};
let squareSize;
let inWall; 
let chefColor = 'red';
let whatText = "test";
let whatTile;
let whatItem;
async function setup() {
  createCanvas(windowWidth, windowHeight);
  squareSize = min(width,height)/TILE_DIMENSIONS;
}

function draw() {
  background(220);
  textSize(30);
  displayKitchen();
  text(whatText, width/2, height/2);
  textSize(20);
  text(inHand, width/1.5, height/2);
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
        fill('green');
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
    console.log('fryer');
    whatTile = 'fryer';
  }
  if (kitchen[y][x] === 3){//cutting
    console.log('cutting');
    whatTile = 'cutting';
  }
  if (kitchen[y][x] === 4){
    console.log('ingredients');
    whatTile = 'ingredients';
  }
  if (kitchen[y][x] === 5){
    console.log('grill');
    whatTile = 'grill';
  }    
  // inWall = collideRectCircle(x*squareSize, y*squareSize, squareSize, squareSize, chef.x, chef.y, chef.size);
}

function keyPressed(){
  if (key === "f" && whatTile === 'fryer'){
    whatText = 'fryer';
    deepFry();
  }
  if (key === "c" && whatTile === 'cutting'){
    whatText = 'cutting';
    cutting();
  }
  if (whatTile === 'ingredients'){
    if (key === "p"){
      whatItem = 'potato';
      inHand.push(whatItem);
    }
    if (key === "m"){
      whatItem = 'meat';
      inHand.push(whatItem);
    }
  }
  if (key === "g" && whatTile === 'grill'){
    whatText = 'grill';
    grillBurger();
  }
}

function cutting(){
  if (whatTile === 'cutting'){
    if (inHand[0] === 'potato'){
      inHand.pop();
      whatItem = 'wedges';
      inHand.push(whatItem);
    }
  }
}
function deepFry(){
  if (inHand[0] === 'wedges' && whatTile === "fryer"){
    inHand.pop();
    whatItem = 'fries';
    inHand.push(whatItem);
  }
}

function grillBurger(){
  if (inHand[0] === 'meat' && whatTile === 'grill'){
    inHand.pop();
    whatItem = 'patty';
    inHand.push(whatItem);
  }
}
