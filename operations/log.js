module.exports = (args) => {
  if (args.length !== 1) throw new Error('Logarithm requires exactly 1 argument');
  if (args[0] <= 0) throw new Error('Logarithm input must be positive');
  return Math.log(args[0]);
};
