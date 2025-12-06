const express = require('express');
const createDepartment = require('../controllers/departmentcontroller');

const router = express.Router();

router.post('/department',createDepartment);

module.exports = router;