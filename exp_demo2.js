var express = require('express');
var app = express();

app.get('/', function (req, res) {
  res.send('This is the Home Page.');
});

app.get('/hello', function (req, res) {
  res.send('Hello World!');
});

app.listen(3000, function () {
  console.log('Server running at http://localhost:3000/');
});
