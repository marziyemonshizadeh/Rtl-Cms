const { dbConnection } = require("./../configs/db");
const { ObjectId } = require("mongodb");

// get
const find = async () => {
  const db = await dbConnection();
  const booksCollection = db.collection("books");
  const books = await booksCollection.find({}).toArray();  
  return books;
};

// getById
const findById = async (bookID) => {
  if (!ObjectId.isValid(bookID)) {
    return { message: "Invalid Book ID" };
  }

  const db = await dbConnection();
  const booksCollection = db.collection("books");

  const book = await booksCollection.findOne({ _id: new ObjectId(bookID) });

  if (book) {
    return book;
  } else {
    return { message: "Book Not Found" };
  }
};

// post
const createBookModel = async (reqBody)=>{
  const db = await dbConnection();
  const booksCollection = db.collection("books");
  const result = await booksCollection.insertOne(reqBody);
  
  if (result.insertedId) {          
    return { message: "New Book Added Successfully", id: result.insertedId };
  } else {
    return { message: "Book Not Created" };
  }
}

// put
const updateBookModel = async (reqBody , bookID)=>{
  if (!ObjectId.isValid(bookID)) {
    return { message: "Invalid Book ID" };
  }
  const { _id, ...fieldsToUpdate } = reqBody;

  const db = await dbConnection();
  const booksCollection = db.collection("books");

  const result = await booksCollection.updateOne({_id: new ObjectId(bookID)},{$set: fieldsToUpdate});
  console.log("put book result",result);
  
  if (result.matchedCount) {
    return { message: "Book Updated Successfully" };
  } else {
    return { message: "Book Not Found" };
  }
}

const backBookModel = async (bookID) => {
  if (!ObjectId.isValid(bookID)) {
    return { message: "Invalid Book ID", status: 400 };
  }

  const db = await dbConnection();
  const booksCollection = db.collection("books");

  const result = await booksCollection.updateOne(
    { _id: new ObjectId(bookID) },
    { $set: { free: 1 } }
  );

  if (result.matchedCount) {
    return { message: "Book Backed Successfully", status: 200 };
  } else {
    return { message: "Book Not Found", status: 404 };
  }
};

// delete
const remove = async (bookID) => {
  const db = await dbConnection();
  const booksCollection = db.collection("books");
  const result = await booksCollection.deleteOne({ _id: new ObjectId(bookID) });

  if (result.deletedCount) {
    return { message: "Book Removed Successfully" };
  } else {
    return { message: "Book Not Found" };
  }
};

module.exports = {
  find,
  findById,
  remove,
  createBookModel,
  updateBookModel,
  backBookModel
};
