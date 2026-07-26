require("./util.js");
const fs = require("node:fs");

const input = fs.readFileSync(0, "utf8").trim();

const windows2 = (xs) => xs.slice(0, -1).map((x, i) => [x, xs[i + 1]]);

const transpose = (matrix) =>
  matrix[0].map((_, i) => matrix.map((row) => row[i]));

const p1 = (input) =>
  [
    input
      .splitlines()
      .map((line) => line.split(" "))
      .map((m) => m.filter((v) => v.length)),
  ]
    .map((m) => m[0].map((_, i) => m.map((row) => row[i])))[0]
    .map((line) => {
      const op = line[line.length - 1];
      const v = line.map((v) => +v).slice(0, line.length - 1);
      return op === "*" ? v.mul() : v.sum();
    })
    .sum();

const p2 = (input) => {
  const m = [input.splitlines().map((line) => line.split())].map((m) =>
    m[0].map((_, i) => m.map((row) => row[i]))
  )[0][0];
  const ops = m.pop();
  const pads = windows2([
    ...(ops.match(/\s+/g) ?? [])
      .map((ws) => ws.length)
      .reduce((acc, v) => [...acc.slice(0, acc.length), acc.pop() + v], [0]),
    undefined,
  ]);
  const padded = pads.map(([start, end], i) =>
    transpose(
      m.map((line) =>
        line.slice(start + i, end ? end + i : undefined).split("")
      )
    ).map((line) => parseInt(line.filter((v) => v != " ").join("")))
  );
  return ops
    .split(/\s+/)
    .map((op, i) => (op === "*" ? padded[i].mul() : padded[i].sum()))
    .sum();
};

print(p1(input));
print(p2(input));
