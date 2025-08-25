const express = require('express');

const app = express();

app.use('/test', (req, res) => {
  res.send('This is testing page');
});

app.use('/', (req, res) => {
  res.send('This is / page');
});

app.listen(7777, () => {
  console.log(
    'Server is listening on port 7777...'
  );
});
