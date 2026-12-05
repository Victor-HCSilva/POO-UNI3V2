class Collision{
    #yes = false

    collision(nave, bullet){
        if (
            bullet.getPosY() <= (nave.getPosY() &&
            bullet.getPosX() <= nave.getPosX() )
        ){
            console.log("colidiu")
            textAlign(LEFT, CENTER);
            textFont('Consolas New');
            textSize(12);

            // Display instructions.
            text('Colidiu', 5, 100, 90);
            this.#yes = true
            bullet.resetPosXAndPosY()
        }
        return this.#yes
    }
}