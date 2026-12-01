class Collision{
    static yes = false

    static collision(nave, bullet){
        if (
            bullet.getPosY() < (nave.getPosY() + nave.getSize()) &&
            (bullet.getPosX() > nave.getPosX()) &&
            (bullet.getPosX() < nave.getPosX() + nave.getSize()) 
        ){
            console.log("colidiu")
            textAlign(LEFT, CENTER);
            textFont('Consolas New');
            textSize(12);

            // Display instructions.
            text('Colidiu', 5, 50, 90);
            this.yes = true
            bullet.resetPosXAndPosY()
            nave.setPoints(1)
        }
        return this.yes
    }
}