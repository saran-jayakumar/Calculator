const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/calculate', (req, res) => {
  const { op, args } = req.body;

  if (!op || !args || !Array.isArray(args)) {
    return res.status(400).json({ error: 'Invalid request. Please provide operation (op) and arguments (args array).' });
  }

  try {
    const opPath = path.join(__dirname, 'operations', `${op}.js`);

    if (!fs.existsSync(opPath)) {
      return res.status(404).json({ error: `Operation '${op}' not found.` });
    }

    const operation = require(opPath);
    const result = operation(args.map(Number));

    res.json({ result });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Calculator server running at http://localhost:${PORT}`);
});
