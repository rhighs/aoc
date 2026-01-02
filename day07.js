require("./util.js");
const fs = require("node:fs");

const input = fs.readFileSync(0, "utf8").trim();

const parseInput = (input) => input.splitlines().map((line) => line.split(""));

const findStart = (grid) => {
  const index = grid.findIndex((line) => line.includes("S"));
  return [grid[index].indexOf("S"), index];
};

const p1 = (input) => {
  const grid = parseInput(input);
  const [x, y] = findStart(grid);
  let beams = [[x, y]];
  let n = 0;

  const unique = (tuples) =>
    [...new Set(tuples.map(([a, b]) => `${a},${b}`))].map((s) =>
      s.split(",").map(Number)
    );

  for (const lno of range(0, grid.length - 1)) {
    const newbeams = [];
    for (const [bx, by] of beams) {
      const cell = grid[by + 1][bx];
      if (cell === "^") {
        n++;
        newbeams.push([bx + 1, by + 1]);
        newbeams.push([bx - 1, by + 1]);
      } else {
        newbeams.push([bx, by + 1]);
      }
    }
    beams = unique(newbeams);
  }
  return n;
};

const p2 = (input) => {
  const grid = parseInput(input);
  const [x, y] = findStart(grid);
  const beams = grid.map((_) => range(0, grid[0].length).map((_) => 0));
  beams[y][x] = 1;
  for (const lno of range(0, grid.length - 1)) {
    for (const bx of range(0, beams[lno].length)) {
      const by = lno;
      const nextcell = grid[by + 1][bx];
      if (beams[by][bx] > 0) {
        if (nextcell === "^") {
          beams[by + 1][bx + 1] += beams[by][bx];
          beams[by + 1][bx - 1] += beams[by][bx];
        } else {
          beams[by + 1][bx] += beams[by][bx];
        }
      }
    }
  }
  return beams[beams.length - 1].sum();
};

print(p1(input));
print(p2(input));
