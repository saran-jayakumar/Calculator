module.exports = (args) => {
  if (args.length !== 1) throw new Error('Cosine requires exactly 1 argument');
  return Math.cos(args[0]);
};
