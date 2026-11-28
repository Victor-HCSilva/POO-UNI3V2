class Bullet{
    #posX;
    #posY;
    #velocity;
    #size = 5;
    #void = 9999

    constructor(x, y, v=5, w, h){
        this.#posX = x
        this.#posY = y 
        this.v = v 
        this.w = w
        this.h = h
    }

    shot(){
        console.log("Foi chamado")
        this.bullet()
        this.moveBullet()
    }

    bullet(){
        circle(this.#posX, this.#posY, this.#size)
        this.moveBullet()
    }

    moveBullet(){
        if(this.#posY < this.#void){
            this.#posY += this.#velocity
        }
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