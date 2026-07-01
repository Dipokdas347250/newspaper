const News=require("../models/News");

// Create
exports.createNews=async(req,res)=>{

const news=await News.create(req.body);

res.status(201).json(news);

};

// Get All
exports.getNews=async(req,res)=>{

const news=await News.find()
.populate("category")
.populate("journalist");

res.json(news);

};

// Get Single
exports.getSingleNews=async(req,res)=>{

const news=await News.findById(req.params.id)
.populate("category")
.populate("journalist");

res.json(news);

};

// Update
exports.updateNews=async(req,res)=>{

const news=await News.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

res.json(news);

};

// Delete
exports.deleteNews=async(req,res)=>{

await News.findByIdAndDelete(req.params.id);

res.json({
message:"News Deleted"
});

};