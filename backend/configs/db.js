const { MongoClient } = require("mongodb");
require("dotenv").config();

const dbConnection = new MongoClient(process.env.dbConnecltionUrl);
const dbName = process.env.dbName;

module.exports = {
  dbConnection: async () => {
    await dbConnection.connect();
    console.log("Connected To DBConnection Successfully :))");

    const db = dbConnection.db(dbName);
    return db;
  },
};
