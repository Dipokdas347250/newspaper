const mongoose=require("mongoose");

const journalistSchema=new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },
    phone:{
        type:String,
        require:true

    },
    designation:{
        type:String,
    },
    profile:{
        type:String,
    },
    news:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"News"
    }]


    

},{
    timestamps:true
});

module.exports=mongoose.model("Journalist",journalistSchema);