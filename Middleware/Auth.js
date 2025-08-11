
const jwt = require("jsonwebtoken");
require('dotenv').config();

const authCheck = (req, res, next) => {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return res.status(403).json({
            success: "false",
            message: "unauthorized.jwt token required."
        })
    };

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(500).json({
            success: "false",
            message: "unauthorized, jwt wrong or expire."
        })
    }
};

module.exports = authCheck;