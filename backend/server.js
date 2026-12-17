const express = require("express");
const app = express()
require("dotenv").config();

const bookController = require("./controllers/bookController");
const userController = require("./controllers/userController");
const rentController = require("./controllers/rentController"); 

// users
app.get("/api/users",(req,res)=>{
  if(req.query.id){
    userController.getOne(req, res);
  }else{
    userController.getAll(req, res);
  }
})
app.post("/api/users",(req,res)=>{
  userController.createOne(req,res)
})
app.put("/api/users",(req,res)=>{
  bookController.updateOne(req, res);  
})
app.put("/api/users/upgrade",(req,res)=>{
  userController.upgradeUserRoleOne(req, res);
})
app.delete("/api/users",(req,res)=>{
  userController.removeOne(req, res);
})

// books
app.get("/api/books",(req,res)=>{
  if(req.query.id){
    bookController.getOne(req, res);
  }else{
    bookController.getAll(req, res);
  }
})
app.post("/api/books",(req,res)=>{
  bookController.createOne(req,res)
})
app.put("/api/books",(req,res)=>{
  bookController.updateOne(req, res);  
})
app.put("/api/books/back",(req,res)=>{
  bookController.backOne(req, res);
})
app.delete("/api/books",(req,res)=>{
  bookController.removeOne(req, res);
})

// rents
app.get("/api/rents",(req,res)=>{
  rentController.getAll(req, res);
})
app.post("/api/books/rent",(req,res)=>{
  rentController.createOne(req, res);
})


app.listen(4000,()=>{
  console.log("server run on port 3000");
})