const Database = require("better-sqlite3");

const db = new Database("skysitedatabase.db");

module.exports = db;