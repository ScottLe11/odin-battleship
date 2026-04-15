import {Ship}  from "./ship.js"

test("hits function increment", () =>{
    const myShip = new Ship(2, 0, 0)
    myShip.hit();
    expect(myShip.num_of_hit).toBe(1);
    
});

test("isSunk not sunk yet", () =>{
    const myShip = new Ship(2, 0, 0)
    myShip.hit();
    expect(myShip.isSunk()).toBe(false);
});



test("isSunk sunk ", () =>{
    const myShip = new Ship(2, 0, 0)
    myShip.hit();
    myShip.hit();
    expect(myShip.isSunk()).toBe(true);
});

/*
testing template:
test("", () =>{

});

*/
