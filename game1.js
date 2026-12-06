// ===== GAME 1: Santa vs Drones =====
// This file has NO setup(), draw() or keyPressed() - p5 only allows one of each,
// and they live in index.js. index.js calls the functions below instead.

var gravity
var friction
var b
var f

var startTime
var timerRunning = false
var game1Running = false
var isHit = false
var background1        // loaded in preload() in index.js
var floatingBalls = []
var nextSpawnTime
var finalTime


// Called once from setup() in index.js
function setupGame1() {
  var c = createCanvas(windowWidth, windowHeight)
  select('#page2').child(c)

  gravity = createVector(0, 0.5)
  friction = 0.99
}


// Called when the button #mainBnt1 is clicked
function startGame1() {
  shiftPage('#page2')

  //julemanden 
  b = new MovingBall(windowWidth / 2, 0, 100, "orange", 5,)
  b.img = santa1
  //fandt en fix i documentation med bounds. Forbliver inden for skærmen  
  b.bounds = [true, true, true, true]   

  f = new FloatingBall(100, 100, 70, "lightblue", 0, 4)
  f.img = Dronepic     
  floatingBalls = [f]

  startTime = millis()
  timerRunning = true
  isHit = false
  nextSpawnTime = millis() + 2000
  game1Running = true
}


// D
function drawGame1() {
  background(background1)
  moveSanta()
  b.update()
  b.constrain()
  b.show()

  if (!isHit && floatingBalls.some(fb => b.hit(fb))) {
    isHit = true
    explosiondeath.play()
    timerRunning = false
    game1Running = false
    finalTime = floor((millis() - startTime) / 1000)
    shiftPage('#page5')   
    return
  }

  if (timerRunning) {
    select('#counter').html(floor((millis() - startTime) / 1000))
    // der her er en timer der spawner en floatingball hvert 10 sekund(det var også såen at fandt ud af "random" fuktionen)
    if (millis() >= nextSpawnTime) {
      var nb = new FloatingBall(100, random(100, height - 100), 70, "lightblue", 0, 4)
      nb.img = Dronepic
      floatingBalls.push(nb)
      nextSpawnTime += 10000
    }
  }

  for (var fb of floatingBalls) {
    fb.update()
    fb.constrain()
    fb.show()
  }
}

//skulle lave en helt ny funktion i stedet for at bruge keyPressedGame1(). Det er som om at keyPressedgame1 kun register første click and i do not know why. 
function moveSanta() {
  
  if (keyIsDown(65)) b.heading.rotate(-0.08)   // A 
  if (keyIsDown(68)) b.heading.rotate(0.08)    // D 

  
  if (keyIsDown(87)) {
    b.forward()                 // W = forward
  } else if (keyIsDown(83)) {
    b.back()                    // S = back
  } else {
    b.velocity.set(0, 0)        
  }
}



// Forbliver just in case hvis vi skal bruge den til noget.
function keyPressedGame1() {

}
