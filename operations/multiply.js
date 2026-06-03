module.exports = (args) => {
  if (args.length !== 2) throw new Error('Multiplication requires exactly 2 arguments');
  return args[0] * args[1];
};
