const _ = require("lodash");

// Safe: no shell commands, no eval
function add(a, b) {
  return Number(a) + Number(b);
}

function uniqueSorted(items) {
  return _.sortBy(_.uniq(items));
}

module.exports = { add, uniqueSorted };
