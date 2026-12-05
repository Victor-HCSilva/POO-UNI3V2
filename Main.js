let e;

function setup() {
    createCanvas(WIDTH, HEIGHT);
    
    nave1 = new Nave(posX1, posY1, velocity)

    bulletPlayer1 = new Bullet(
      bulletVelocity
    )
    e = new Enemy(150, 50, velocity)    
  }
  
  function draw() {

    background(backgroundColor)
    
    if (screen === "menu"){
      textAlign(LEFT, CENTER);
      textFont('Consolas New');
      textSize(12);

      // Display instructions.
      text('Click enter para começar: ',  WIDTH/3, HEIGHT/2, 90);

      if (keyIsDown(" ")){
        screen = "start"
      }
    }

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

    if (nave1.getPoints() > 10){
      screen = "restart"
      nave1.resetPoints()
    }

    if (screen === "start"){
      textAlign(LEFT, CENTER);
      textFont('Consolas New');
      textSize(12);
  
      // Display instructions.
      text('Pontuação: ' + nave1.getPoints(), 5, 50, 90);
        
      
      // 1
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
      
      nave1.doNotLeave(WIDTH, HEIGHT)
      nave1.create();
  
      let c = new Collision()
  
      e.drawEnemy()
  
    if (c.collision(e, bulletPlayer1)){      
      nave1.setPoints()
      e.changeLocation(WIDTH)
    }
  }
}
