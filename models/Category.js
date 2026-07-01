const mongoose=require("mongoose");

const categorySchema=new mongoose.Schema({

    name:{
        type:String,
        required:true
    },
    news:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"News"
    }],
   

    description:String

},{
    timestamps:true
});

module.exports=mongoose.model("Category",categorySchema);