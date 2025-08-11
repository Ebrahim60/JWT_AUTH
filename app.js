const express = require('express');
const app = express();
const cors = require('cors');
const userRouter = require('./Router/userRouter');


app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).send(`<h1>Welcome to the sever....</h1>`);
});

app.use("/user", userRouter);


app.use((req, res, next) => {
    res.status(404).json({
        success: "false",
        message: "Router not found."
    });
});

app.use((error, req, res, next) => {
    res.status(500).json({
        success: "false",
        message: "Something Broke."
    });
});


module.exports = app;