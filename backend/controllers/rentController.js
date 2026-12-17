const RentModel = require("./../models/Rent");
const parseBody = require("../utils/parseBody");

const createOne = async (req, res) => {
  try {
    const body = await parseBody(req);
    const result = await RentModel.createRentModel(body);

    const status = result.status || 201;
    res.writeHead(status, { "Content-Type": "application/json" });
    res.write(JSON.stringify(result));
    res.end();
  } catch (err) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.write(JSON.stringify({ message: err.message }));
    res.end();
  }
};

const getAll = async (req, res) => {
  try {
    const rents = await RentModel.find();
    res.writeHead(200, { "Content-Type": "application/json" });
    res.write(JSON.stringify(rents));
    res.end();
  } catch (err) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.write(JSON.stringify({ message: err.message }));
    res.end();
  }
};

module.exports = {
  createOne,
  getAll,
};