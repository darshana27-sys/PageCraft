const { client } = require("../config/db");

const db = client.db("pagecraft");
const users = db.collection("users");

async function createUser(userData) {
    const result = await users.insertOne(userData);
    return result;
}

async function getUserByEmail(email) {
    return await users.findOne({ email });
}

module.exports = {
    createUser,
    getUserByEmail
};