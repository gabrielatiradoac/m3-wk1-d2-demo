var express = require('express');
var app = express();

// middleware runs on every request
app.use(function (req, res, next) {
  console.log('A request was made:', req.method, req.url);
  next(); // move to the next handler
});

app.get('/home', function (req, res) {
  res.send('Home Page');
});

app.get('/about', function (req, res) {
  res.send('About Page');
});

app.listen(3000, function () {
  console.log('Server running at http://localhost:3000/');
});
