const router = require('express').Router();

router.get('/', (req, res, next) => {
  res.json({ status: 'This is the User Api Microservice' });
});

router.use('/users', require('./users.routes'));

module.exports = router;
