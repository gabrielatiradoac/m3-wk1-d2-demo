var express = require('express');
var app = express();

var router = require('./exp_demo3a'); // same directory

app.use('/routedemo', router);

app.listen(3000, function () {
  console.log('Server running at http://localhost:3000/');
});
