const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    firstname:String,
    lastname:String,
    age:Number,
    department:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"department"
    }
})

module.exports = mongoose.model("user", userSchema);