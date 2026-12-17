const { dbConnection } = require("./../configs/db");
const { ObjectId } = require("mongodb");

// rent a book
const createRentModel = async (reqBody) => {
  const { userID, bookID } = reqBody;

  if (!userID || !bookID) {
    return { message: "userID and bookID are required", status: 400 };
  }

  if (!ObjectId.isValid(bookID) || !ObjectId.isValid(userID)) {
    return { message: "Invalid userID or bookID", status: 400 };
  }

  const db = await dbConnection();
  const booksCollection = db.collection("books");
  const rentsCollection = db.collection("rents");

  // ✅ atomic: only update if the book exists AND free === 1
  const updatedBook = await booksCollection.findOneAndUpdate(
    { _id: new ObjectId(bookID), free: 1 },
    { $set: { free: 0 } },
    { returnDocument: "after" }
  );

  // MongoDB driver v5+: returns { value } — v6+: returns the doc directly
  const book = updatedBook?.value ?? updatedBook;

  if (!book) {
    return { message: "This book is not free", status: 401 };
  }

  const newRent = {
    userID: new ObjectId(userID),
    bookID: new ObjectId(bookID),
    rentedAt: new Date(),
  };

  const result = await rentsCollection.insertOne(newRent);

  if (result.insertedId) {
    return {
      message: "Book Reserved Successfully",
      rentId: result.insertedId,
      status: 201,
    };
  }

  // rollback if insert failed (rare, but safe)
  await booksCollection.updateOne(
    { _id: new ObjectId(bookID) },
    { $set: { free: 1 } }
  );

  return { message: "Rent Not Created", status: 500 };
};

// (optional) list all rents
const find = async () => {
  const db = await dbConnection();
  const rentsCollection = db.collection("rents");
  return rentsCollection.find({}).toArray();
};

module.exports = {
  createRentModel,
  find,
};