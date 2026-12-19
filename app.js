const { exec } = require("child_process");
const _ = require("lodash");

// Intentionally insecure: user input concatenated into a shell command
function listFiles(userInput) {
  exec("ls " + userInput, (err, stdout) => console.log(stdout));
}

// Intentionally insecure: eval on dynamic input
function calculate(expression) {
  return eval(expression);
}

module.exports = { listFiles, calculate, _ };
