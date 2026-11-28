
let nave;

function setup() {
    createCanvas(HEIGHT, WIDTH);
    nave = new Nave(200, 200, 4)
  }
  
  function draw() {
    background("gray")

    // 1
    if (keyIsDown(LEFT_ARROW)) {
      nave.arrowsControls("LEFT");
    }
    if (keyIsDown(RIGHT_ARROW)) {
      nave.arrowsControls("RIGHT");
    }
    if (keyIsDown(UP_ARROW)) {
      nave.arrowsControls("UP");
    }
    if (keyIsDown(DOWN_ARROW)) {
      nave.arrowsControls("DOWN");
    }

    // 2
    // if (keyIsDown("a")) {
    //   nave.KeyControls("a");
    // }
    // if (keyIsDown("d")) {
    //   nave.KeyControls("d");
    // }
    // if (keyIsDown("w")) {
    //   nave.KeyControls("w");
    // }
    // if (keyIsDown("s")) {
    //   nave.KeyControls("s");
    // }

    nave.create();
    nave.doNotLeave(WIDTH, HEIGHT)
  }

