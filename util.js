Array.prototype.inspect = function (func) {
  return this.map(v => (func(v), v));
}
