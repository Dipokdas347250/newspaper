const mongoose=require("mongoose");

const newsSchema=new mongoose.Schema({

    newstitle:{
        type:String,
        required:true
    },

    shortdescription:{
        type:String,
        required:true
    },
    fulldescription:{
        type:String,
        required:true
    },



    category:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Category",
        
    },

    journalist:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Journalist",
        
    },
    
    status:{
        type:String,
    },

    

},{
    timestamps:true
});

module.exports=mongoose.model("News",newsSchema);