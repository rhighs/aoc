require('./util.js');
const fs = require("node:fs");
const input = fs.readFileSync(0, "utf8").trim();
const parseInput = input => input.split("\n").map(pack => pack.split(''));

const p1 = input => 
  parseInput(input)
    .map(
      nums => 
        nums.map((n, i) => 
          nums.slice(i + 1)
            .map(v => parseInt(n + v))
        )
        .flat()
        .max()
    )
    .sum()


const findMax = (nums, len) => {
  if (len === 0) return '';
  const { index, value } = nums.slice(0, nums.length - len + 1).imax();
  return value + findMax(nums.slice(index + 1), len - 1)
}

const p2 = input =>
  parseInput(input)
    .map(v => findMax(v, 12))
    .map(v => +v)
    .sum()

console.log(p1(input))
console.log(p2(input))
