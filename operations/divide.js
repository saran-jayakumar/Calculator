module.exports = (args) => {
  if (args.length !== 2) throw new Error('Division requires exactly 2 arguments');
  if (args[1] === 0) throw new Error('Division by zero');
  return args[0] / args[1];
};
