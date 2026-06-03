module.exports = (args) => {
  if (args.length !== 1) throw new Error('Sine requires exactly 1 argument');
  return Math.sin(args[0]);
};
