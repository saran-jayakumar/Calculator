module.exports = (args) => {
  if (args.length !== 1) throw new Error('Square root requires exactly 1 argument');
  if (args[0] < 0) throw new Error('Cannot calculate square root of a negative number');
  return Math.sqrt(args[0]);
};
