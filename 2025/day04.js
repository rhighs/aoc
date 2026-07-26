require('./util.js');
const fs = require("node:fs");

const input = fs.readFileSync(0, "utf8").trim();
const parseInput = input => input.split("\n").map(line => line.split(''));
const PAPER = '@';

const dirs = [
  { x: -1, y: -1 },
  { x: 0,  y: -1 },
  { x: 1,  y: -1 },
  { x: -1, y: 1  },
  { x: 0,  y: 1  },
  { x: 1,  y: 1  },
  { x: -1, y: 0  },
  { x: 1,  y: 0  },
]

const inBounds = (grid, x, y) => y < grid.length && x < grid[0].length && x >= 0 && y >= 0;

const explore = grid => {
  const positions = [];
  let ok = 0;
  for (const y of range(0, grid.length)) {
    for (const x of range(0, grid[y].length)) {
      if (grid[y][x] === PAPER) {
        let c = 0;
        for (const dir of dirs) {
          const [scanx, scany] = [dir.x + x, dir.y + y];
          if (inBounds(grid, scanx, scany) && grid[scany][scanx] === PAPER)
            c++;
        }
        if (c < 4) { ok++; positions.push([y, x]); }
      }
    }
  }
  return [ok, positions];
}

const p1 = input => {
  const grid = parseInput(input);
  const [found, _] = explore(grid);
  return found;
}

const p2 = input => {
  const grid = parseInput(input);
  let total = 0;
  while (true) {
    const [found, positions] = explore(grid);
    if (found === 0)
      break;
    for (const [y, x] of positions)
      grid[y][x] = '.';
    total += found;
  }
  return total;
}

console.log(p1(input))
console.log(p2(input))
