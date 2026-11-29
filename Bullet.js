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
        return this.#posX === undefined && this.#posY === undefined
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

    getOrSetPosX(action, value){
        if (action.toLowerCase() === "get"){
            return this.#posX
        } if (action.toLowerCase() === "set" && typeof(value) == "number"){
             this.#posX = value
        }
    }

    getOrSetPosY(action, value){
        if (action.toLowerCase() === "get"){
            return this.#posY
        } if (action.toLowerCase() === "set" && typeof(value) == "number"){
             this.#posY = value
        }
    }

    leave(w, h){
        if(this.#posX > w + this.#void){
            this.#posX = this.#void
            this.#posY = this.#void
        }  
    }
}