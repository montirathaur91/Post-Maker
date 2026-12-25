const mongoose = require("mongoose")
const dotenv = require('dotenv');

async function connectDb() {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log("Connected to DB")
}

module.exports = connectDb
