const mongoose = require("mongoose");

const authSchema = new mongoose.Schema(
    {
        fullName : {
            type : String,
            required : true,
            minlength : 2,
            trim : true      
        },
        username : {
            type : String,
            required : true,
            minlength : 3,
            unique : true,   
            trim : true,
            lowercase : true //kyoki vrna siwach, Siwach, Siwach teeno alag alag user name leta iss karan
        },
        email : {
            type : String,
            required : true,
            unique : true,
            trim : true,
            lowercase : true,
            match : /@/,
        },
        password : {
            type : String,
            required : true,
            minlength : 8
        },
        gender : {
            type : String,
            enum : ["male", "female", "other"],
            required : true
        }
    },
    {timestamps : true}
)

const User = mongoose.model("User", authSchema );
module.exports = User;