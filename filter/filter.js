// 2) Adults only — predicate on objects
const users = [
  { name: 'A', age: 17 },
  { name: 'B', age: 22 },
  { name: 'C', age: 16 },
  { name: 'D', age: 30 }
];
const adults = users.filter(u => u.age >= 18).map( u => `${u.name} (${u.age})`);
console.log(adults);  


// 3) The search-bar pattern
const products = [
  { name: 'Red Shirt' }, { name: 'Blue Hat' },
  { name: 'Red Shoes' }, { name: 'Green Bag' }
];
const q = 'red';
const matching = products.filter(p =>
  p.name.toLowerCase().includes(q.toLowerCase())
);
console.log(matching);