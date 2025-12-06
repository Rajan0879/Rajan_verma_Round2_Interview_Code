const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  departmentName: String,
  students: [{ type: mongoose.Schema.Types.ObjectId,
       ref:"user"
   }],
});

module.exports = mongoose.model("department", userSchema);
