var express = require('express');
var router = express.Router();

router.get('/', function (req, res) {
  res.send('Router Home Page.');
});

router.get('/hello', function (req, res) {
  res.send('Hello from the Router!');
});

module.exports = router;
