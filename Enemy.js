class Enemy{
    #posX;
    #posY;
    #velocity;
    #size = 30;

    constructor(x, y, v){
        this.#velocity = v
        this.#posX = x
        this.#posY = y
    }

    #getRandomArbitrary(min, max) {
        return Math.random() * (max - min) + min;
      }

    drawEnemy(){
        circle(this.#posX, this.#posY, this.#size)

        // circle(
        //     this.#getRandomArbitrary(this.#posX / 2, this.#posX), 
        //     this.#getRandomArbitrary(this.#posY / 2, this.#posY), 
        //     this.#size
        // )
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

    changeLocation(w){
        this.#posX = this.#getRandomArbitrary(this.#size, w - this.#size)
    }

}