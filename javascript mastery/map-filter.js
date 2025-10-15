//PRODUCT PRICES
const arr =[200, 500, 1000, 1500]
const output = arr.map(x=>Math.round((x *1.1)))
console.log(output)

//ODD NUMBERS
const odd = [1, 4, 7, 10, 13, 16];
const result = odd.filter(x=> (x % 2))
console.log(result)

//SONG CHOICES
 const songs = ["calm down", "go down", "no stress"];
const capital = songs.map(x=> (x.song[0].toUpperCase() + songs.slice(1)) )
console.log(capital)

const foods = [
  { name: "Burger", price: 1500 },
  { name: "Pizza", price: 4000 },
  { name: "Shawarma", price: 2500 },
  { name: "Suya", price: 1000 }
];
const res = foods.filter(x=> (x.price <= 2000))
console.log(res)