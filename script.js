/*
Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?
Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?
la riposta e : 1 oggetto essendo che il secondo burger prende il riferimento del primo non la cooia */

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


const hamburger = { 
	name: "Cheese Burger", 
	weight: 250,
	ingredients: ["Cheese", "Meat", "Bread", "Tomato"]
};

const secondBurger = {...hamburger};
secondBurger.ingredients[0] = "Salad";

console.log(hamburger.ingredients[0]); // ?
console.log(secondBurger.ingredients[0]); // ?

/*P.S.: Ricordati che gli Array, come gli oggetti, sono dei Reference Type (Tipi di Riferimento)!
Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?
nel hamburger.ingredients[0] viene stampato salad 
nel secondBurger.ingredients[0 viene stampato salad 
Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?
ce solo un humburger e un ingrediente 
*/

const hamburger = { 
	name: "Cheese Burger", 
	weight: 250,
	maker: {
		name: "Anonymous Chef",
		restaurant: {
			name: "Hyur's Burgers",
			address: "Main Street, 123",
			isOpen: true,
		},
		age: 29
	}
};

const secondBurger = structuredClone(hamburger); //6
const thirdBurger = structuredClone(hamburger);  // 9

//Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice? 3 poi 6 poi 9

const chef = {
	name: "Chef Hyur",
	age: 29,
	makeBurger: function(num = 1){
		console.log(`Ecco ${num} hamburger per te!`);
	},
}

const secondChef= {...chef};
console.log(chef);
console.log(secondChef);

const restaurant = {
	name: "Hyur's Burgers",
	address: {
		street: 'Main Street',
		number: 123,
	},
	openingDate: new Date(2025, 3, 11),
	isOpen: false,
};

const secondRetarant = structuredClone(restaurant);
console.log(restaurant);
console.log(secondRetarant);

//Qual è il metodo migliore per clonare l’oggetto chef, e perché? lo spred operation cosi ci copia come si deve l'ooggetto con le proprieta giuste 
//Qual è il metodo migliore per clonare l’oggetto restaurant, e perché?