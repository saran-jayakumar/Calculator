module.exports = (args) => {
  if (args.length !== 1) throw new Error('Tangent requires exactly 1 argument');
  return Math.tan(args[0]);
};
