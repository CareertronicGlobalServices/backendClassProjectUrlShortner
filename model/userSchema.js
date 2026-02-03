const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name : {
        type: String,
        required: false,
        
    },
    username :{
        type: String,
        required: true,
        
    },

    email: {
        type: String,
        required: true,
        unique: true,

    },
    password:{
        type:String,
        required: true,
    }
    
    
},
{timestamps: true})

const user= mongoose.model("USER", userSchema)

module.exports = user;