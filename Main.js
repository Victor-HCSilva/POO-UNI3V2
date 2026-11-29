function setup() {
    createCanvas(WIDTH, HEIGHT);
    
    nave1 = new Nave(posX1, posY1, velocity)
    bulletPlayer1 = new Bullet(
      bulletVelocity,
      WIDTH, 
      HEIGHT
    )
  }
  
  function draw() {

    background(backgroundColor)
    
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
    
}
