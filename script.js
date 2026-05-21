const hamburger = { name: "Cheese Burger", weight: 250 };
const secondBurger = hamburger;
secondBurger.name = 'Double Cheese Burger';
secondBurger.weight = 500;

console.log(hamburger.name); // ? 
//const hamburger = { name: "doble cheese burger", weight: 500 };
//nel primo caso viene modicato quindi ci stampa doble cheese burger
console.log(secondBurger.name ); // ?
//const hamburger = { name: "doble cheese burger", weight: 500 };
//qua il secondo oggetto viene modificato in doble cheese burger