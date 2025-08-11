const mongoose = require('mongoose');
require('dotenv').config();

const DBConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("DB is connected.");
    } catch (error) {
        console.log(error.message);
    }

};

module.exports = DBConnection;