const mongoose = require("mongoose")

const connectingMongo = async()=>{

    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/NOTATODO");
        console.log("MongoDB connected successfully");
    }catch(e){
        console.log("Failed to connect");
        console.log(e.message);
        process.exit(1)
    }

}

module.exports = connectingMongo;