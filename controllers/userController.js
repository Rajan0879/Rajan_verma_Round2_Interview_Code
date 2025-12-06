const userModel = require('../models/userModel')
const departmentModel = require('../models/departmentModel')


const createUser =async(req, res)=>{
   const {firstname , lastname,age,department } = req.body;
   const newUser = new userModel({firstname , lastname,age,department});
   
   await newUser.save()
   await departmentModel.findByIdAndUpdate(department._id ,{
    $push:{"user": newUser._id}
   },{new:true})

   res.send(newUser);
}

const getUser = async(req,res)=>{
    const users = await userModel.find().populate();
    
    res.send(users)
}



module.exports= {createUser,getUser};