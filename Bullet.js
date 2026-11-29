class Bullet{
    #posX;
    #posY;
    #velocity;
    #size = 6;
    #void = -30
    #isShooting = false
    

    constructor(v, w, h){
        this.#velocity = v 
        this.w = w
        this.h = h
    }

    setPosXAndPosY(x, y){
        this.#posX = x
        this.#posY = y 
    }

    resetPosXAndPosY(){
        this.#posX = undefined
        this.#posY = undefined 
    }

    isUndefined(){
        return ((this.#posX == undefined || this.#posX == NaN) &&
         (this.#posY == undefined || this.#posY == NaN ))
    }

    shot(){
        this.bullet()
        this.moveBullet()
    }


    bullet(){
        if (!this.isUndefined()){
            circle(this.#posX, this.#posY, this.#size)
        }
    }   

    moveBullet(){
        if (this.#isShooting){
            this.#posY -= this.#velocity
            if (this.#posY <= this.#void){
                this.#isShooting = false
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

    leave(w, h){
        if(this.#posX > w + this.#void){
            this.#posX = this.#void
            this.#posY = this.#void
        }  
    }
}