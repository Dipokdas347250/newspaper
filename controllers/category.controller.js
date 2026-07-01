const Category=require("../models/Category");

// Create
exports.createCategory=async(req,res)=>{
try{

const category=await Category.create(req.body);

res.status(201).json(category);

}catch(error){

res.status(500).json({message:error.message});

}
};

// Get All
exports.getCategories=async(req,res)=>{

const categories=await Category.find();

res.json(categories);

};

// Get Single
exports.getCategory=async(req,res)=>{

const category=await Category.findById(req.params.id);

res.json(category);

};

// Update
exports.updateCategory=async(req,res)=>{

const category=await Category.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

res.json(category);

};

// Delete
exports.deleteCategory=async(req,res)=>{

await Category.findByIdAndDelete(req.params.id);

res.json({
message:"Category Deleted"
});

};