require("./util.js");
const fs = require("node:fs");

const input = fs.readFileSync(0, "utf8").trim();

const parseInput = (input) =>
  input
    .splitlines()
    .map((line) => line.split(",").map((v) => +v))
    .map(([x, y, z]) => ({ x, y, z }));

const square = (x) => x * x;

const dist = ({ x: x1, y: y1, z: z1 }, { x: x2, y: y2, z: z2 }) =>
  Math.sqrt(square(x1 - x2) + square(y1 - y2) + square(z1 - z2));

const makeDSU = (n) => {
  const parent = Array.from({ length: n }, (_, i) => i);
  const size = Array(n).fill(1);

  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };

  const union = (a, b) => {
    let ra = find(a);
    let rb = find(b);
    if (ra === rb) return;
    if (size[ra] < size[rb]) [ra, rb] = [rb, ra];
    parent[rb] = ra;
    size[ra] += size[rb];
  };

  const componentSizes = () => {
    const counts = new Map();
    for (let i = 0; i < n; i++) {
      const r = find(i);
      counts.set(r, (counts.get(r) || 0) + 1);
    }
    return [...counts.values()];
  };

  const count = () => {
    return new Set(parent).size;
  };

  return { union, componentSizes, parent, size, count };
};

const p1 = (input) => {
  const boxes = parseInput(input);
  const n = boxes.length;

  const edges = [];
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      edges.push([dist(boxes[i], boxes[j]), i, j]);
    }
  }

  edges.sort((a, b) => a[0] - b[0]);

  const uf = makeDSU(n);
  const limit = Math.min(1000, edges.length);
  for (let t = 0; t < limit; t++) {
    const [_dist, i, j] = edges[t];
    uf.union(i, j);
  }

  const [a, b, c, ...tail] = uf.componentSizes().sort((a, b) => b - a);
  return [a, b, c].mul();
};

const p2 = (input) => {
  const boxes = parseInput(input);
  const n = boxes.length;

  const edges = [];
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      edges.push([dist(boxes[i], boxes[j]), i, j]);
    }
  }

  edges.sort((a, b) => a[0] - b[0]);

  const uf = makeDSU(n);
  const limit = Math.min(Infinity, edges.length);
  for (let t = 0; t < limit; t++) {
    const [_dist, i, j] = edges[t];
    uf.union(i, j);
    if (uf.componentSizes().length === 1) {
      return boxes[i].x * boxes[j].x;
    }
  }

  return 0;
};

print(p1(input));
print(p2(input));
