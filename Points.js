class Point{
    static addPointIfHasCollision(nave, bullet){
        if (Collision.collision(nave, bullet)){
            return 1
        }
        return 0
    }
}