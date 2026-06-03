module.exports = (args) => {
  if (args.length !== 1) throw new Error('Factorial requires exactly 1 argument');
  if (args[0] < 0 || !Number.isInteger(args[0])) throw new Error('Factorial requires a non-negative integer');

  let result = 1;
  for (let i = 2; i <= args[0]; i++) {
    result *= i;
  }
  return result;
};
