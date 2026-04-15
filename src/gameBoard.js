import Ship from "./ship.js"
class gameBoard{
    // gameboard should be a 10x10 grid
    // grid[][] = ship/water
    
    constructor(){
        this.grid = [];
        for (let i = 0; i < 10; ++i){
            this.grid[i] = Array(10).fill(null);
        }

        this.missShots = [];
        
    }

    receiveAttack(){

    }

}

class Player{
    constructor(){

    }
}

export {gameBoard, Player};