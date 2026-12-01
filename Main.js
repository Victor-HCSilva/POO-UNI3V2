function setup() {
    createCanvas(WIDTH, HEIGHT);
    
    nave1 = new Nave(posX1, posY1, velocity)
    nave2 = new Nave(posX2, posY2, velocity)

    bulletPlayer1 = new Bullet(
      bulletVelocity
    )

    bulletPlayer2 = new Bullet(
      bulletVelocity
    )
  }
  
  function draw() {


    background(backgroundColor)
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

    nave2.doNotLeave(WIDTH, HEIGHT)
    nave2.create()

    
    // Verificam as colisões
    // nave1.checkCollision(nave2, bulletPlayer1)
    let c = new Collision()
    

    if (c.collision(nave2, bulletPlayer1)){
      nave1.setPoints()
    }
}
