// Project Title
// Your Name
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

const FRYER = 'fryer';
const INGREDIENTS = 'ingredients';
const CUTTING = 'cutting';
const GRILL = 'grill';
const POTATO = 'potato';
const BUN = 'bun';
const MEAT = 'meat';
const FRIES = 'fries';
const PATTY = 'patty';
const WEDGES = 'wedges';
let kitchen = 
[[1,1,1,1,6,1,1,5,1,1,1,1,1,1],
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
let i = 0;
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
      if (kitchen[y][x] === 6){
        fill('orange');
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
  

  if (kitchen[y][x] === 0){
    whatTile = 'floor';
  }
  if (kitchen[y][x] === 2){//Fries
    whatTile = FRYER;
  }
  if (kitchen[y][x] === 3){//cutting
    whatTile = CUTTING;
  }
  if (kitchen[y][x] === 4){
    whatTile = INGREDIENTS;
  }
  if (kitchen[y][x] === 5){
    whatTile = GRILL;
  }
  if (kitchen[y][x] === 6){
    whatTile = 'assemble';
  }     
  // inWall = collideRectCircle(x*squareSize, y*squareSize, squareSize, squareSize, chef.x, chef.y, chef.size);
}

function keyPressed(){
  if (key === "f" && whatTile === FRYER){
    whatText = FRYER;
    deepFry();
  }
  if (key === "b" && whatTile === 'assemble'){
    whatText = 'assemble';
  }
  if (key === "c" && whatTile === CUTTING){
    whatText = CUTTING;
    cutting();
  }
  if (whatTile === INGREDIENTS){
    if (key === "p"){
      whatItem = POTATO;
      inHand.push(whatItem);
      if (inHand.length > 1){
        i++;
      }
    }
    if (key === "m"){
      whatItem = MEAT;
      inHand.push(whatItem);
      if (inHand.length > 1){
        i++;
      }
    }
    if (key === 'b'){
      whatItem = BUN;
      inHand.push(whatItem);
      if (inHand.length > 1){
        i++;
      }
    }
  }
  if (key === "g" && whatTile === GRILL){
    whatText = GRILL;
    grillBurger();
  }
}

function cutting(){
  if (whatTile === CUTTING){
    if (inHand[i] === POTATO){
      inHand.pop();
      whatItem = WEDGES;
      inHand.push(whatItem);
    }
  }
}
function deepFry(){
  if (inHand[i] === WEDGES && whatTile === FRYER){
    inHand.pop();
    whatItem = FRIES;
    inHand.push(whatItem);
  }
}

function grillBurger(){
  if (inHand[i] === MEAT && whatTile === GRILL){
    inHand.pop();
    whatItem = PATTY;
    inHand.push(whatItem);
  }
}
