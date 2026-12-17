const http = require("http");
const url = require("url");
require("dotenv").config();

const bookController = require("./controllers/bookController");
const userController = require("./controllers/userController");
const rentController = require("./controllers/rentController"); 

const server = http.createServer((req, res) => {
  if (req.method === "GET" && eq.url.startsWith("/api/users")) {
    const parsedUrl = url.parse(req.url, true);
  
    if (parsedUrl.query.id) {
      userController.getOne(req, res);      // /api/users?id=abc
    } else {
      userController.getAll(req, res);      // /api/users
    }
  } else if (req.method === "GET" && req.url.startsWith("/api/books")) {
    const parsedUrl = url.parse(req.url, true);
  
    if (parsedUrl.query.id) {
      bookController.getOne(req, res);      // /api/books?id=abc
    } else {
      bookController.getAll(req, res);      // /api/books
    }
  }else if (req.method === "DELETE" && req.url.startsWith("/api/books")) {
    bookController.removeOne(req, res);
  } else if (req.method === "POST" && req.url === "/api/books") {
    bookController.createOne(req,res)
  } else if (req.method === "PUT" && req.url.startsWith("/api/books/back")) {
    bookController.backOne(req, res);
  } else if (req.method === "PUT" && req.url.startsWith("/api/books")) {
    bookController.updateOne(req, res);  
  } else if (req.method === "POST" && req.url === "/api/users") {
    userController.createOne(req,res)
  } else if (req.method === "PUT" && req.url.startsWith("/api/users/upgrade")) {
    userController.upgradeUserRoleOne(req, res);
  } else if (req.method === "PUT" && req.url.startsWith("/api/users")) {
    userController.updateOne(req, res);  
  } else if (req.method === "POST" && req.url === "/api/books/rent") {
    rentController.createOne(req, res);
  } else if (req.method === "GET" && req.url === "/api/rents") {
    rentController.getAll(req, res); 
  }
});

server.listen(process.env.PORT, () => {
  console.log(`Server Rinning On Port ${process.env.PORT}`);
});
