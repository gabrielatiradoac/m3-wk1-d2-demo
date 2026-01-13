var express = require('express');
var app = express();

app.get('/home', function (req, res) {
  res.send('Home Page');
});

app.get('/about', function (req, res) {
  res.send('About Page');
});

app.listen(3000, function () {
  console.log('Server running at http://localhost:3000/');
});
