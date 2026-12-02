var gravity 
var friction
var b
var f

var db
var bSound
var startTime
var timerRunning = false
var santa
var Dronepic
var isHit = false
var background1
var floatingBalls = []


async function setup() {
  
  background1 = await loadImage
  santa = await loadImage
  Dronepic = await loadImage("./assets/Drone.png")
  
  
  var c = createCanvas(windowWidth, windowHeight);
  select('#page2').child(c)
  
  
  
  gravity = createVector(0, 0.5)
  friction = 0.99
  
  b = new Ball(windowWidth/2, 0, 100, "orange", 12, )
  f = new FloatingBall(100, 100, 70, "lightblue", 0, 4, Dronepic)
  floatingBalls.push(f)


  
}

function updateHighscore(scores){
  var container = select('')
  container.html('')
  scores.forEach(s => {
    var da = createDiv()
    da.elt.textContent = s.name + ': ' + s.time + 's'
    da.parent(container)
  })
}





function startGame() {
  shiftPage('#page2')
  startTime = millis()
  timerRunning = true
  isHit = false
  floatingBalls = [f]
  nextSpawnTime = millis() + 10000
}


function draw() {
  background(background1) 
  b.update()
  b.constrain()
  b.show()
  if(!isHit && floatingBalls.some(fb => b.hit(fb))){
    isHit = true
    points--
    bSound.play()
    timerRunning = false
    finalTime = floor((millis() - startTime) / 1000)
    select('#finalTime').html(finalTime)
    shiftPage('')
  }
  select('#info').html(points)

  if(timerRunning){
    select('#counter').html(floor((millis() - startTime) / 1000))
    // der her er en timer der spawner en floatingball hvert 10 sekund(det var også såen at fandt ud af "random" fuktionen)
    if(millis() >= nextSpawnTime){
     floatingBalls.push(new FloatingBall(100, random(100, 1200), 70, "lightblue", 0, 4, Dronepic)) 
      nextSpawnTime += 10000
    }
  }

  for(var fb of floatingBalls){
    fb.update()
    fb.constrain()
    fb.show()
  }
}

function keyPressed() {
  if(key == " "){
    b.jump()
    floatingBalls.forEach(fb => fb.jump())
  }
}

