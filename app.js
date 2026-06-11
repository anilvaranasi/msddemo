const express = require('express');
const app = express();

app.get('/search', (req, res) => {
  const q = req.query.q || '';
  res.send(`<html><body>Search results: ${q}</body></html>`);
});

app.get('/run', (req, res) => {
  const code = req.query.code || '2 + 2';
  const result = eval(code);
  res.send(String(result));
});

app.listen(3000, () => {
  console.log('Demo app listening on port 3000');
});
