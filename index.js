var Explosiondeath
var introMusic
var game3startangry
var Death
var Dronefly
var game1startexplosion
var explosiondeath
var hohoho
var Dronepic


function preload() {
  introMusic = loadSound("./assets/fortnitefestive.mp3")
  game3startangry = loadSound("./assets/Angry.mp3")
  Death = loadSound("./assets/Death.mp3")
  Dronefly = loadSound("./assets/DroneFly.mp3")
  game1startexplosion = loadSound("./assets/Exploooooooooosion.mp3")
  explosiondeath = loadSound("./assets/explosiondeath.mp3")
  hohoho = loadSound("./assets/hohoho.mp3")
  Dronepic = loadImage("./assets/Drone.png")
  snow1 = loadImage("./assets/snow1.gif")
  CandyStart = loadImage("./assets/christmassticknobg.png")
  Candy = loadImage("./assets/Candy.png")
  background1 = loadImage("./assets/Game1DRONEWAR.jpg")
  santa1 = loadImage("./assets/santa.png")
}


function setup(){
  setupGame1()   

  introMusic.loop = true
  introMusic.volume = 0.20
 
  select('#startBtn').mousePressed(() => {
  introMusic.play()

  select('#startBtn').addClass('hidden')
  select('#snowLayer').addClass('visible')              // 1) sne

  setTimeout(() => {
    select('#splashLayer').addClass('visible')          // 2) splash
  }, 3500)

  setTimeout(() => {
    select('#page0').addClass('menuIntro')              // 3) titel + knapper fader ind og flyver ud til siden
  }, 6500)

  setTimeout(() => { shiftPage('#page1') }, 11600)      // 4) skift når animationen (4s) er færdig
  })


  select('#mainBnt1').mousePressed(()=>{
    // startGame bliver kaldt fra game1.js 
    startGame1()   
    game1startexplosion.play()
    introMusic.stop()
  })

  select('#mainBnt2').mousePressed(()=>{
    // startGame bliver kaldt fra game2.js 
    shiftPage('#page3')
    hohoho.play()
    introMusic.stop()
  })

  select('#mainBnt3').mousePressed(()=>{
    // startGame bliver kaldt fra game3.js 
    shiftPage('#page4')
    game3startangry.play()
    introMusic.stop()

    
  })
  select('#backBnt').mousePressed(()=>{
    // startGame bliver kaldt fra game3.js 
    shiftPage('#page1')
    introMusic.play()
  })


}

// klader draw hvis game1,2 eller 3 skal kører. 
function draw() {
  if (game1Running) drawGame1()
  // later: if (game2Running) drawGame2()
  // later: if (game3Running) drawGame3()
}


// Single action keys ONLY. Vi har nu fuckede det op flere gange. Bruge det kun til en funktion der  skal have keys som skal clickes en gang!!!!!!
function keyPressed() {
  if (game1Running) keyPressedGame1()
}

