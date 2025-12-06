const sendData =(req, res)=>{
   const {name , lastname} = req.body;

   res.send({name,lastname})
}

module.exports = sendData;