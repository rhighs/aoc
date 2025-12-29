const util = require("node:util");

global.range = (start, end) =>
  Array.from({ length: end - start }, (_, i) => i + start)

global.print = (...args) =>
  console.log(
    ...args.map(arg => util.inspect(arg, { depth: Infinity, colors:  true}))
  )

Array.prototype.inspect = function (func = console.log) {
  return this.map(v => (func(v), v));
}

Array.prototype.max = function() {
  return Math.max.apply(Math, this)
}

Array.prototype.min = function() {
  return Math.min.apply(Math, this)
}

String.prototype.splitlines = function () {
  return this.split(/\r?\n/)
}

Array.prototype.imax = function() {
  return this.length === 0 ? null :
  this.reduce((best, val, i) =>
    val > best.value ? { index: i, value: val } : best,
    { index: 0, value: this[0] }
  );
};

Array.prototype.imin = function() {
  return this.length === 0 ? null :
  this.reduce((best, val, i) =>
    val < best.value ? { index: i, value: val } : best,
    { index: 0, value: this[0] }
  );
};

Array.prototype.sum = function() {
  return this.reduce((acc, v) => acc + v, 0);
};

Array.prototype.mul = function() {
  return this.reduce((acc, v) => acc * v, 1);
};

