var express = require('express');
var app = express();

app.get('/home', function (req, res) {
  res.send('Home Page');
});

app.get('/about', function (req, res) {
  res.send('About Page');
});

// 404 handler (must be last)
app.use(function (req, res) {
  res.status(404).send('404 - Page Not Found');
});

app.listen(3000, function () {
  console.log('Server running at http://localhost:3000/');
});
