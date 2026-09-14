const mongoose = require("mongoose");

const authSchema = new mongoose.Schema(
    {
        fullName : {
            type : String,
            required : true,
            minlength : 2,
            trim : true      
        },
        userName : {
            type : String,
            required : true,
            minlength : 3,
            unique : true,   
            trim : true      
        },
        email : {
            type : String,
            required : true,
            unique : true,
            trim : true,
            match : /@/,
        },
        password : {
            type : String,
            required : true,
        },
        gender : {
            type : String,
            enum : ["male", "female", "other"],
            required : true
        }
    },
    {timestamps : true}
)

const User = mongoose.model("User", "authSchema ");
module.exports = User;