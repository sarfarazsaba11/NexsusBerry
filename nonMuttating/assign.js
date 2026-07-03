// Products Pipeline — Lecture 14 assignment starter
// Fill in each TODO using ONLY array methods (.filter/.map/.reduce/.find/.sort).
// No for/while loops, no .push into result arrays, no spread/destructuring.

const products = [
  { id: 1, name: 'Laptop',     price: 1200, stock: 5 },
  { id: 2, name: 'Phone',      price: 800,  stock: 0 },
  { id: 3, name: 'Headphones', price: 150,  stock: 20 },
  { id: 4, name: 'Watch',      price: 300,  stock: 0 },
  { id: 5, name: 'Tablet',     price: 600,  stock: 8 },
  { id: 6, name: 'Tablet2',    price: 2600,  stock: 8 }
];

// The id we look up in requirement 5. Change this to test other cases.
const lookupId = 99;

// Requirement 2: in-stock names.
// TODO: chain .filter (stock > 0) then .map (to name).
const inStockNames = products.filter(p => p.stock > 0).map(p => p.name); // <-- replace with the chain
console.log('In-stock names:', inStockNames);

// Requirement 3: total inventory value (sum of price * stock for ALL products).
// TODO: use a single .reduce with an initial value of 0.
const totalValue = products.reduce((acc, p) => acc + p.price*p.stock,0); // <-- replace with the .reduce
console.log('Total inventory value: $' + totalValue);

// Requirement 4: most expensive product.
// TODO: use .reduce (or .sort + [0] on a copy) to get the product with the highest price.
//const mostExpensive = { name: '???', price: 0 }; // <-- replace

const mostExpensive = products.reduce((acc, p) => (p.price > acc.price ? p:acc  ))

console.log('Most expensive: ' + mostExpensive.name + ' ($' + mostExpensive.price + ')');

// Requirement 5: look up a product by id, guard the not-found case.
// TODO: use .find, then log the name OR 'not found'.
//const found = undefined; // <-- replace with the .find
//console.log('Lookup id ' + lookupId + ': ' + (found ? found.name : 'not found'));

const found = products.find(p => p.id === lookupId )

console.log('Lookup id ' + lookupId + ': ' + (found ? found.name : 'not found'))

// Requirement (stretch-friendly): catalog line — in-stock, sorted by price desc.
// TODO: .filter (stock > 0) then .sort (price descending) then .map to `name — $price`.

//const catalog = []; // <-- replace with the chain

const catalog = products.filter(p => p.stock > 0 ).sort((a,b) => b.price -a.price).map(p => p.name + '-$' + p.price);
console.log('Catalog (in-stock, price desc): ' + catalog.join(', '));

//console.log('Catalog (in-stock, price desc): ' + catalog.join(', '));

const lowStock = products
  .filter(p => p.stock >= 1 && p.stock <= 5)
  .map(p => p.name)
  .join(', ');
console.log('Low-stock alert: ' + (lowStock || 'none'));


const allInStock = products.every(p => p.stock > 0);
const anyOutOfStock = products.some(p => p.stock === 0);
console.log('All in stock? ' + allInStock + ' | Any out of stock? ' + anyOutOfStock);