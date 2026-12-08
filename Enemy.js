class Enemy{
    #posX;
    #posY;
    #velocity;
    #size = 30;
    #bulletSize = 5 
    #bulletVelocity = 3

    constructor(x, y, v){
        this.#velocity = v
        this.#posX = x
        this.#posY = y
    }

    // Retorna uma posição aleatória
    #getRandomArbitrary(min, max) {
        return Math.random() * (max - min) + min;
      }

    drawEnemy(){
        circle(this.#posX, this.#posY, this.#size)
    }
    
    setSize(newS){
        this.#size = newS
    }
    getSize(newS){
        return this.#size 
    }

    getPosX(){
        return this.#posX
    }

    setPosX(value){
        this.#posX = value
    }

    getPosY(){
        return this.#posY
    }

    setPosY(value){
        this.#posY = value
    }
    
    // Muda a posição do desenho
    changeLocation(w){
        this.#posX = this.#getRandomArbitrary(this.#size, w - this.#size)
    }

    shot(){
        console.log()
        let tempY = this.#posY
        circle(this.getPosX(), tempY, this.#bulletSize)
        if(this.getPosY() < 999){
            tempY = (tempY + this.#bulletVelocity)
        }
    }

}