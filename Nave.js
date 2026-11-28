class Nave{
    #posX;
    #posY;
    #velocity;
    #size;

    constructor(x, y, v){
        this.#posX = x 
        this.#posY = y
        this.#velocity = v
        this.#size = 50;
    }
  
    create(){
        square(this.#posX, this.#posY, this.#size);
    }
  
    arrowsControls(key){
        key = key.toLowerCase()

        if (key === "left") {
            this.#posX-=this.#velocity;
        }
        if (key === "right"){
            this.#posX+=this.#velocity;    
        }
        if (key === "up"){  
            this.#posY-=this.#velocity
        }
        if (key === "down"){  
            this.#posY+=this.#velocity
        } 
        if (key === "space"){
            this.shot()
        }
    }

    KeyControls(key){
        key = key.toLowerCase()
        
        if (key === "a") {
            this.#posX-=this.#velocity;
        }
        if (key === "d"){
            this.#posX+=this.#velocity;    
        }
        if (key === "w"){  
            this.#posY-=this.#velocity
        }
        if (key === "s"){  
            this.#posY+=this.#velocity
        } if (key === "e"){
            this.shot()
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

    doNotLeave(w, h){
        if(this.#posX > w - this.#size){
            this.#posX = w - this.#size
        }  
        if(this.#posX < 0){
            this.#posX = 0
        }  
        if(this.#posY > h - this.#size){
            this.#posY = h - this.#size
        } 
        if(this.#posY < 0){
            this.#posY = 0
        } 
    }

    shot(w, h){
        let b = new Bullet(this.#posX + (this.#size / 2), this.#posY, 5, w, h)
        b.shot()
    }
}
