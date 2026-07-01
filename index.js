const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db")

const app = express();

app.use(cors());
app.use(express.json());
connectDB()


app.use("/api/categories",require("./routes/category.routes"));
app.use("/api/journalists",require("./routes/journalist.routes"));
app.use("/api/news",require("./routes/news.routes"));

app.get("/",(req,res)=>{
    res.send("Newspaper API Running");
});

app.listen(process.env.PORT,()=>{
    console.log("Server Started");
});