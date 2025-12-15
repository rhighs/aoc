const fs = require("node:fs");

global.range = (start, end) =>
  Array.from({ length: end - start }, (_, i) => i + start)

global.print = console.log

Array.prototype.inspect = function (func) {
  return this.map(v => (func(v), v));
}

Array.prototype.max = function() {
  return Math.max.apply(Math, this)
}

Array.prototype.min = function() {
  return Math.min.apply(Math, this)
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

