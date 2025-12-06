const express = require('express');
const sendData = require('../controllers/firstController');

const router = express.Router();

router.post('/data',sendData);

module.exports = router;