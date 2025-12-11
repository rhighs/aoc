require('./util.js');
const fs = require("node:fs");
const input = fs.readFileSync(0, "utf8").trim();

const range = (start, end) =>
  Array.from({ length: end - start }, (_, i) => i + start)
const parseInput = input => 
  input.split(",").map(range => range.split("-").map(v => +v));

const repeats = (s) => {
  const n = s.length;
  for (let k = 1; k <= n / 2; k++) {
    if (n % k !== 0) continue;
    const block = s.slice(0, k);
    let ok = true;
    for (let i = k; i < n; i += k) {
      if (s.slice(i, i + k) !== block) {
        ok = false;
        break;
      }
    }
    if (ok) return true;
  }
  return false;
}

const base = (input, validate) => 
  parseInput(input)
    .map(r => range(r[0], r[1]))
    .map(r => r.filter(validate))
    .flat()
    .reduce((acc, v) => acc + v, 0)

const halfLen = str => Math.ceil(str.length / 2)

const p1 = input => base(input,
  num => [num.toString()]
  .map(s => [
    s.slice(0, halfLen(s)),
    s.slice(halfLen(s), s.length)
  ])
  .map(([h1, h2]) => h1 === h2)[0]
)

const p2 = input => base(input,
  n => repeats(n.toString())
)

console.log(p1(input))
console.log(p2(input))
