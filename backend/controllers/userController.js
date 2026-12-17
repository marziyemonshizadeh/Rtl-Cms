const url = require("url");

const UserModel = require("./../models/User");
const parseBody = require("../utils/parseBody");

const getAll = async (req, res) => {
  try {
    const users = await UserModel.find();

    res.writeHead(200, { "Content-Type": "application/json" });
    res.write(JSON.stringify(users));
    res.end();
  } catch (err) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.write(JSON.stringify({ message: err.message }));
    res.end();
  }
};

const getOne = async (req, res) => {
  try {
    const parsedUrl = url.parse(req.url, true);
    const userID = parsedUrl.query.id;

    if (!userID) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.write(JSON.stringify({ message: "User ID is required" }));
      res.end();
      return;
    }

    const user = await UserModel.findById(userID);

    if (user.message) {
      const status = user.message === "Invalid User ID" ? 400 : 404;
      res.writeHead(status, { "Content-Type": "application/json" });
      res.write(JSON.stringify(user));
      res.end();
      return;
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.write(JSON.stringify(user));
    res.end();
  } catch (err) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.write(JSON.stringify({ message: err.message }));
    res.end();
  }
};

const createOne = async (req, res) => {
  try {
    const body = await parseBody(req);
    const result = await UserModel.createUserModel(body);

    const status = result.status || 201;
    res.writeHead(status, { "Content-Type": "application/json" });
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
    const body = await parseBody(req);

    const parsedUrl = url.parse(req.url, true);
    const userID = parsedUrl.query.id;

    if (!userID) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.write(JSON.stringify({ message: "User ID is required" }));
      res.end();
      return;
    }

    const result = await UserModel.updateCrimeModel(body, userID);

    res.writeHead(200, { "Content-Type": "application/json" });
    res.write(JSON.stringify(result));
    res.end();
  } catch (err) {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.write(JSON.stringify({ message: err.message }));
    res.end();
  }
};

const upgradeUserRoleOne = async (req, res) => {
  try {
    const parsedUrl = url.parse(req.url, true);
    const userID = parsedUrl.query.id;

    if (!userID) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.write(JSON.stringify({ message: "User ID is required" }));
      res.end();
      return;
    }

    const result = await UserModel.upgradeModel(userID);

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

const removeOne = async (req, res) => {
  try {
    const parsedUrl = url.parse(req.url, true);
    const userID = parsedUrl.query.id;

    if (!userID) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.write(JSON.stringify({ message: "User ID is required" }));
      res.end();
      return;
    }

    const result = await UserModel.remove(userID);

    res.writeHead(200, { "Content-Type": "application/json" });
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
  createOne,
  updateOne,
  upgradeUserRoleOne,
  removeOne,
};
