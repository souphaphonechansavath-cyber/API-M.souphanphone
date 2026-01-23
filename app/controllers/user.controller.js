const User = require('../models/user.model');
const jwt = require('jsonwebtoken');
require('dotenv').config();

/* ================= REGISTER ================= */
exports.create = (req, res) => {
    const { email, password } = req.body || {};

    if (!email || !password) {
        return res.status(400).send({
            message: "Email and Password cannot be empty!"
        });
    }

    const newUser = new User({ email, password });

    User.create(newUser, (error, data) => {
        if (error) {
            res.status(500).send({
                message: error.message || "Some error occurred"
            });
        } else {
            res.status(201).send(data);
        }
    });
};

/* ================= LOGIN ================= */
exports.login = (req, res) => {
    const { email, password } = req.body || {};

    if (!email || !password) {
        return res.status(400).send({
            message: "Email and Password required!"
        });
    }

    User.loginByEmailAndPassword(email, password, (error, user) => {
        if (hasError(res, error)) return;

        const accessToken = generateAccessToken(user.id);
        const refreshToken = generateRefreshToken(accessToken, user.id);

        res.json({ accessToken, refreshToken });
    });
};

/* ================= HELPERS ================= */
const generateAccessToken = (userId) => {
    return jwt.sign(
        { userId },
        process.env.SECRET_KEY,
        { expiresIn: '1h' }
    );
};

const generateRefreshToken = (accessToken, userId) => {
    return jwt.sign(
        { userId, accessToken },
        process.env.REFRESH_KEY,
        { expiresIn: '7d' }
    );
};

const hasError = (res, error) => {
    if (error) {
        if (error.kind === 'not_found') {
            res.status(401).send({ message: "Invalid email or password" });
        } else {
            res.status(500).send({ message: "Some error occurred" });
        }
        return true;
    }
    return false;
};
