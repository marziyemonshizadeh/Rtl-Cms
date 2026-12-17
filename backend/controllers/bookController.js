const url = require("url");

const BookModel = require("./../models/Book");
const parseBody = require("../utils/parseBody");

const getAll = async (req, res) => {
  const books = await BookModel.find();

  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify(books));
  res.end();
};

const getOne = async (req, res) => {
  try {
    const parsedUrl = url.parse(req.url, true);
    const bookID = parsedUrl.query.id;

    if (!bookID) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.write(JSON.stringify({ message: "Book ID is required" }));
      res.end();
      return;
    }

    const book = await BookModel.findById(bookID);

    // Model returns { message: "Book Not Found" } when missing
    if (book.message) {
      const status = book.message === "Invalid Book ID" ? 400 : 404;
      res.writeHead(status, { "Content-Type": "application/json" });
      res.write(JSON.stringify(book));
      res.end();
      return;
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.write(JSON.stringify(book));
    res.end();
  } catch (err) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.write(JSON.stringify({ message: err.message }));
    res.end();
  }
};

const removeOne = async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const bookID = parsedUrl.query.id;

  const removedBook = await BookModel.remove(bookID);
  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify(removedBook));
  res.end();
};

const createOne = async (req, res) => {
  try {
    const book = await parseBody(req);    
    const result = await BookModel.createBookModel(book);

    res.writeHead(201, { "Content-Type": "application/json" });
    res.write(JSON.stringify(result));
    res.end();
  } catch (err) {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.write(JSON.stringify({ message: err.message }));
    res.end();
  }
};

const updateOne = async (req, res) => {
  try {
    const book = await parseBody(req);

    const parsedUrl = url.parse(req.url, true);
    const bookID = parsedUrl.query.id;

    const result = await BookModel.updateBookModel(book,bookID);

    res.writeHead(200, { "Content-Type": "application/json" });
    res.write(JSON.stringify(result));
    res.end();
  } catch (err) {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.write(JSON.stringify({ message: err.message }));
    res.end();
  }
};

const backOne = async (req, res) => {
  try {
    const parsedUrl = url.parse(req.url, true);
    const bookID = parsedUrl.query.id;

    if (!bookID) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.write(JSON.stringify({ message: "Book ID is required" }));
      res.end();
      return;
    }

    const result = await BookModel.backBookModel(bookID);

    const status = result.status || 200;
    res.writeHead(status, { "Content-Type": "application/json" });
    res.write(JSON.stringify(result));
    res.end();
  } catch (err) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.write(JSON.stringify({ message: err.message }));
    res.end();
  }
};

module.exports = {
  getAll,
  getOne,
  removeOne,
  createOne,
  updateOne,
  backOne
};
