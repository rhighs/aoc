const fs = require("node:fs");
const input = fs.readFileSync(0, "utf8").trim();

const _c = (input, pwdMaker) => input.split("\n")
  .map(([dir, ...rest]) => [dir, +rest.join('')])
  .map(([dir, value]) => [dir, value % 100, Math.floor(value / 100)])
  .map(([dir, value, times]) => [dir === 'L' ? -value : value, times])
  .reduce(([acc, c], [value, times]) =>
    [acc + value > 99
      ? acc + value - 100
      : acc + value < 0
        ? acc + value + 100
        : acc + value, 
      pwdMaker(acc, value, c, times)], [50, 0])[1];

const p1 = input => _c(input, (acc, _value, c, _times) => c + (acc === 0))
const p2 = input => _c(input, (acc, value, c, times) => c + times + ((acc + value <= 0 || acc + value > 99) && acc != 0))

console.log(p1(input));
console.log(p2(input));
