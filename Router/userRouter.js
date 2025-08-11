const express = require('express');
const { signUp, signIn, profileControler } = require('../Controllers/userControllers');
const { registerValidation, loginValidation } = require('../Validation/userValidation');
const authCheck = require('../Middleware/Auth');
const router = express.Router();


router.get("/profile", authCheck, profileControler);

router.post("/login", loginValidation, signIn);

router.post("/register", registerValidation, signUp);




module.exports = router;