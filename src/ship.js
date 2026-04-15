class Ship{
    constructor(len, num_of_hit, sunk){
        this.len = len;
        this.num_of_hit = num_of_hit;
        this.sunk = sunk;
    }


    hit(){
        this.num_of_hit += 1;    
    }

    isSunk(){
        // if (this.len == this.num_of_hit){
        //     return true;
        // }
        // else{
        //     return false
        // }
        return this.num_of_hit >= this.len;
    }
}

export {Ship};