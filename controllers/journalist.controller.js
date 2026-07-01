const Journalist=require("../models/Journalist");

exports.createJournalist=async(req,res)=>{

const journalist=await Journalist.create(req.body);

res.status(201).json(journalist);

};

exports.getJournalists=async(req,res)=>{

const journalists=await Journalist.find();

res.json(journalists);

};

exports.getJournalist=async(req,res)=>{

const journalist=await Journalist.findById(req.params.id);

res.json(journalist);

};

exports.updateJournalist=async(req,res)=>{

const journalist=await Journalist.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

res.json(journalist);

};

exports.deleteJournalist=async(req,res)=>{

await Journalist.findByIdAndDelete(req.params.id);

res.json({
message:"Journalist Deleted"
});

};