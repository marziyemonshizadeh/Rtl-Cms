const { dbConnection } = require("./../configs/db");
const { ObjectId } = require("mongodb");

// get
const find = async () => {
  const db = await dbConnection();
  const usersCollection = db.collection("users");
  const users = await usersCollection.find({}).toArray();
  return users;
};

// getById
const findById = async (userID) => {
  if (!ObjectId.isValid(userID)) {
    return { message: "Invalid user ID" };
  }

  const db = await dbConnection();
  const usersCollection = db.collection("users");

  const user = await usersCollection.findOne({ _id: new ObjectId(userID) });
  console.log("get by id result ---------", result);

  if (user) {
    return user;
  } else {
    return { message: "USER Not Found" };
  }
};

// post
const createUserModel = async (reqBody) => {
  const db = await dbConnection();
  const usersCollection = db.collection("users");
  const result = await usersCollection.insertOne(reqBody);

  console.log("add result ---------", result);

  if (result.insertedId) {
    return { message: "New User Added Successfully", id: result.insertedId };
  } else {
    return { message: "User Not Created" };
  }
};

// put
const updateUserModel = async (reqBody, userID) => {
  if (!ObjectId.isValid(userID)) {
    return { message: "Invalid User ID" };
  }
  const { _id, ...fieldsToUpdate } = reqBody;

  const db = await dbConnection();
  const usersCollection = db.collection("users");

  const result = await usersCollection.updateOne(
    { _id: new ObjectId(userID) },
    { $set: fieldsToUpdate },
  );
  console.log("put result ---------", result);

  if (result.matchedCount) {
    return { message: "User Updated Successfully" };
  } else {
    return { message: "User Not Found" };
  }
};
const upgradeUserRoleModel = async (userID) => {
  if (!ObjectId.isValid(userID)) {
    return { message: "Invalid User ID", status: 400 };
  }

  const db = await dbConnection();
  const usersCollection = db.collection("users");

  const result = await usersCollection.updateOne(
    { _id: new ObjectId(userID) },
    { $set: { role: "ADMIN" } },
  );

  if (result.matchedCount) {
    return { message: "User Upgraded Successfully", status: 200 };
  } else {
    return { message: "User Not Found", status: 404 };
  }
};

// delete
const remove = async (userID) => {
  const db = await dbConnection();
  const usersCollection = db.collection("users");
  const result = await usersCollection.deleteOne({ _id: new ObjectId(userID) });
  console.log("remove result ---------", result);

  if (result.deletedCount) {
    return { message: "User Removed Successfully" };
  } else {
    return { message: "User Not Found" };
  }
};

module.exports = {
  find,
  findById,
  remove,
  createUserModel,
  updateUserModel,
  upgradeUserRoleModel,
};
