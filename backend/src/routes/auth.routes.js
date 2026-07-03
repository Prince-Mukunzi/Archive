const express = require("express");
const { register, login } = require("../controllers/auth.controller");

const router = express.Router();

// POST /auth/register — Create a new account
router.post("/register", register);

// POST /auth/login — Sign in and get a JWT token
router.post("/login", login);

module.exports = router;
