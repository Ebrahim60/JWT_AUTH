const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../Models/userModel');

const signUp = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const user = await User.findOne({ email });

        if (user) {
            return res.status(409).json({
                success: "false",
                message: "User is already exist."
            });
        };

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();
        res.status(201).json({
            success: "true",
            messsage: "User is created.",
            newUser
        });
    } catch (error) {
        res.status(500).json({
            success: "false",
            message: "User not created."
        });
    };
};


const signIn = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(409).json({
                success: "false",
                message: "User is does not exist."
            });
        };

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(409).json({
                success: "false",
                message: "Password does not match."
            });
        };

        const token = jwt.sign(
            { email: user.email, id: user._id, name: user.name },
            process.env.JWT_SECRET,
            { expiresIn: "24h" }
        );

        res.status(201).json({
            success: "true",
            messsage: `${user.name} is login.`,
            token: `Bearer ${token}`

        });
    } catch (error) {
        res.status(500).json({
            success: "false",
            message: "Server error to log in user."
        });
    };
};


const profileControler = (req, res) => {
    const { email, name, id } = req.user;
    res.status(200).send(`<h1>User Information</h1>\n\nId:${id}\nName: ${name}\nEmail: ${email}`);
};

module.exports = { signUp, signIn, profileControler };