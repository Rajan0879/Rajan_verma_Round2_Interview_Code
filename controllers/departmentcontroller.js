const userModel = require('../models/userModel')
const departmentModel = require('../models/departmentModel')

const createDepartment =async(req,res)=>{
    const {departmentName} = req.body;

    const newDepartment = new departmentModel({departmentName});

    await newDepartment.save()

    res.send(newDepartment)

}

module.exports = createDepartment;