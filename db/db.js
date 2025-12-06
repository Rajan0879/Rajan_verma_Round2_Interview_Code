const mongoose = require('mongoose');

const connectDb = async ()=>{
    await mongoose.connect('ADD_YOUR_MONGODB_URL');
    console.log("MongoDb Connected")
}

module.exports = connectDb;