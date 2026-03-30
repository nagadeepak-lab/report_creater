const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('i came to home');
});

module.exports = app;


