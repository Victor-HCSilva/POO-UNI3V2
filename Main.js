
function setup() {
    createCanvas(WIDTH, HEIGHT);
    
    nave1 = new Nave(posX1, posY1, velocity)

    bulletPlayer1 = new Bullet(
      bulletVelocity
    )
    enemy = new Enemy(150, 50, velocity)    
  }
  
  function draw() {

    background(backgroundColor)
    
    // Menu
    if (screen === "menu"){
      push()
      textAlign(LEFT, CENTER);
      textFont('Consolas New');
      fill(fontColor.black); 
      textSize(12);
      
      // Display instructions.
      text('Click enter para começar: ',  WIDTH/3, HEIGHT/2, 90);
      pop()

      if (keyIsDown(" ")){
        screen = "start"
      }
    }

    // Play again
    if (screen === "restart"){
      textAlign(LEFT, CENTER);
      textFont('Consolas New');
      textSize(12);

      // Display instructions.
      text('Click r para jogar novamente: ',  WIDTH/3, HEIGHT/2, 90);

      if (keyIsDown("r")){
        screen = "start"
      }
    }

    // Reset
    if (nave1.getPoints() > restartValue){
      screen = "restart"
      nave1.resetPoints()
      backgroundColor = colors.default
    }

    // Game
    if (screen === "start"){
      backgroundColor = colors.playng
      textAlign(LEFT, CENTER);
      textFont('Consolas New');
      textSize(12);
  
      // Display instructions.
      push()
      fill(fontColor.white); 
      text('Pontuação: ' + nave1.getPoints(), 5, 50, 90);
      pop()
      if (keyIsDown(LEFT_ARROW)) {
        nave1.arrowsControls("LEFT");
      }
      if (keyIsDown(RIGHT_ARROW)) {
        nave1.arrowsControls("RIGHT");
      }
      if (keyIsDown(UP_ARROW)) {
        nave1.arrowsControls("UP");
      }
      if (keyIsDown(DOWN_ARROW)) {
        nave1.arrowsControls("DOWN");
      }
  
      // Atirar
      if (keyIsDown(" ")){
        if (bulletPlayer1.isUndefined()){
          bulletPlayer1.setPosXAndPosY(
            nave1.getPosX() + nave1.getSize() / 2,
            nave1.getPosY(),
          )
        } 
          bulletPlayer1.setIsShoting(true) 
      }
      
      if (bulletPlayer1.getIsShoting()){
        bulletPlayer1.shot() 
        bulletPlayer1.moveBullet()
      }
      
      // Limite de tela
      nave1.doNotLeave(WIDTH, HEIGHT)
      nave1.create();
      enemy.drawEnemy()
      enemy.shot()
  
      collisionObject = new Collision()
  
    if (collisionObject.collision(enemy, bulletPlayer1)){      
      nave1.setPoints()
      enemy.changeLocation(WIDTH)
    }
  }
}
