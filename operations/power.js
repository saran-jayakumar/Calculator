module.exports = (args) => {
  if (args.length !== 2) throw new Error('Power requires exactly 2 arguments');
  return Math.pow(args[0], args[1]);
};
