const fs = require('node:fs');

const args = process.argv.slice(2);

const data = fs.readFileSync(args[0], 'utf8');
const seen = {}
const ids = data.split('\n').filter(line => line.trim() !== '').map(id => Number(id));
ids.map((id) => seen[id] = seen[id] ? ++seen[id] : 1);
const sortedIds = Object.keys(seen).sort((a, b) => seen[b] - seen[a]);
const reverseSortedIds = Object.keys(seen).sort((a, b) => seen[a] - seen[b]);
// console.log(sortedIds.slice(0, 3).reduce((acc, cur) => acc * cur, 1));
console.log(reverseSortedIds.slice(0, 3).reduce((acc, cur) => acc * cur, 1));
