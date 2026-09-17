const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            minlength: 1,
            maxlength : 100,
            trim: true
        },

        description: {
            type: String,
            trim: true,
            maxlenght : 1000
        },

        priority: {
            type: String,
            required: true,
            enum: ["low", "medium", "high", "urgent"]
        },

        category: {
            type: String,
            enum: ["work", "personal", "study", "project"]
        },

        status : {
            type : String,
            enum: ["todo", "in-progress", "completed"],
            default : "todo"
        },

        startDate: {
            type: Date,
            required: true
        },

        endDate: {
            type: Date,
            required: true,
            validate : {
                validator : function(value){
                    return value >= this.startDate
                },
                message : "End date must be greater than or equal to start date"
            }
        },

        reminder: {
            type: String,
            enum: ["Doesn't repeat", "daily", "weekly", "monthly"],
            default : "Doesn't repeat"
        },
        // owner : {
        //     type : mongoose.Schema.Types.ObjectId,
        //     ref: "User",
        //     required : true
        // }
    },

    { timestamps: true }
);

const NotaTodo = mongoose.model("NotaTodo", todoSchema);

module.exports = NotaTodo;