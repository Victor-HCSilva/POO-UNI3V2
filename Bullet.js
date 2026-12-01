class Bullet{
    #posX;
    #posY;
    #velocity;
    #size = 6;
    #void = -30
    #isShooting = false

    constructor(v){
        this.#velocity = v  
    }

    setPosXAndPosY(x, y){
        this.#posX = x
        this.#posY = y 
    }

    resetPosXAndPosY(){
        this.#posX = undefined
        this.#posY = undefined 
        this.#isShooting = false
    }

    isUndefined(){
        return (this.#posX == undefined) && (this.#posY == undefined) 
    }

    shot(){
        this.bullet()
        this.moveBullet()
    }

    bullet(){
        if (!this.isUndefined()){
            circle(this.#posX, this.#posY, this.#size)
        } else {
            console.log("posX e posY não definidos: ", this.#posX, this.#posY )
        }
    }   

    moveBullet(){
        if (this.#isShooting){
            // Movimento horizontal
            this.#posY -= this.#velocity

            // Reset
            if (this.#posY <= this.#void){
                this.resetPosXAndPosY()
            }
        }
    }

    getIsShoting(){
        return this.#isShooting
    }

    setIsShoting(value){
        this.#isShooting = value
    }

    getSize(){
        return this.#size 
    }

    setSize(newS){
        this.#size = newS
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
}