var express = require('express');
var app = express();

app.get('/user/:id', function (req, res) {
  res.send('User ID: ' + req.params.id);
});

app.listen(3000, function () {
  console.log('Server running at http://localhost:3000/');
});
