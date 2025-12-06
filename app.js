const express = require('express');
const firstroute = require('./routes/firstRoute');
const userroute = require('./routes/userRoute');
const departmentRoute = require('./routes/departmentRoute')
const connectDb = require('./db/db');

const app = express();
app.use(express.json())

connectDb();


app.use('/api', firstroute);
app.use('/api', userroute);
app.use('/api',departmentRoute)




app.listen(3000,()=>{
    console.log("Server started")
})