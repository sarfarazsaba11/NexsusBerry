const names = ["Ahmed", "Ali","Bilal"]

const greetings = names.map(n => `hello ${n}`)

console.log(greetings)

//  =======================================


// 3) Transform a list of OBJECTS — React's daily bread
const users = [
  { name: 'Sara', age: 27 },
  { name: 'Alex', age: 31 },
  { name: 'Jin',  age: 24 }
];


const labels = users.map(u => `${u.name} (${u.age})`)

console.log(labels)


// 4) Use the index — second callback arg
const arr = ['a', 'b', 'c'];
const labeled = arr.map((item, i) => `${i}: ${item}`);
console.log(labeled);   // ['0: a', '1: b', '2: c']


// WRONG — braces interpreted as function body, not object literal

const broken = users.map( u  => {name:u.name})

console.log(broken)

// RIGHT — wrap the object in parens
const fixed = users.map(u => ({ name: u.name }));
console.log(fixed);      // [{ name: 'Sara' }, { name: 'Alex' }]

// Also right — explicit return inside braces
const alsoFixed = users.map(u => {
  return { name: u.name };
});
console.log(alsoFixed);  // [{ name: 'Sara' }, { name: 'Alex' }]

// React-style list build (preview L24)
const items = ['A', 'B', 'C'];
const html = items.map(x => `<li>${x}</li>`).join('');
console.log(html);   