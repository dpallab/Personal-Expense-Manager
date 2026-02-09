
const jwt = require('jsonwebtoken');
const express = require('express');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const mongoose = require('mongoose');
const multer = require('multer');
const User = require('../Models/user.js');
const dotenv = require('dotenv');
dotenv.config();

exports.register = async (req, res) => {
    const image = req.file;
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email: email })
    if (existingUser) {
        res.status(400).json({ "message": "Email already Registered" });
    }
    else {
        try {
            const encPassword = await bcrypt.hash(password, 10);
            const user = new User({ name: name, email: email, password: encPassword, image: image ? image.filename : null })
            await user.save();
            res.status(200).json({ "message": "Registration Completed" });
        }
        catch (error) {
            console.log("Registration error in backend is:- ", error)
        }
    }
}


exports.login = async (req, res) => {
    const { email, password } = req.body;
    // const image= req.file;

    const existingUser = await User.findOne({ email: email });
    if (!existingUser) {
        return res.status(400).json({ "message": "User not found" });
    }

    const isPasswordCorrect = await bcrypt.compare(password, existingUser.password);
    if (!isPasswordCorrect) {
        return res.status(400).json({ "message": "Invalid password" });
    }

    // Generate JWT token (you can store this in localStorage/cookie)
    const token = jwt.sign({ name: existingUser.name, image: existingUser.image }, process.env.JWT_SECRET, { expiresIn: '1h' });
    return res.status(200).json({ "message": "Login successful", token });
};



