require('./util.js');
const fs = require("node:fs");

const input = fs.readFileSync(0, "utf8").trim();

const parseInput = input => [input.split("\n\n")].map(([ranges, ids]) => ({
  ranges: ranges.split("\n").map(line => line.split("-").map(v => +v)),
  ids: ids.split("\n").map(v => +v)
}))[0]

const inRange = (v, [ min, max ]) => v >= min && v <= max;

const merge = ([a1, b1], [a2, b2]) => {
  const min1 = Math.min(a1, b1), max1 = Math.max(a1, b1)
  const min2 = Math.min(a2, b2), max2 = Math.max(a2, b2)
  return (max1 < min2 || max2 < min1)
    ? undefined
    : [Math.min(min1, min2), Math.max(max1, max2)]
}

const p1 = input => {
  const { ranges, ids } = parseInput(input);
  return ids.reduce(
    (acc, v) =>
      ranges.find(r => inRange(v, r)) !== undefined
        ? acc + 1
        : acc, 0)
}

const p2 = input => {
  const { ranges } = parseInput(input);
  return ranges
    .map(([a, b]) => [Math.min(a, b), Math.max(a, b)])
    .sort((r1, r2) => r1[0] - r2[0])
    .reduce((acc, r) => {
      const last = acc[acc.length - 1]
      if (!last) return [r]

      const merged = merge(last, r)
      return merged
        ? [...acc.slice(0, -1), merged]
        : [...acc, r]
    }, [])
    .reduce((acc, v) => acc + v[1] - v[0] + 1, 0)
}

print(p1(input))
print(p2(input))
