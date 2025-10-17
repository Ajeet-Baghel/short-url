const express = require("express");

const {handleUserSignup,handleUserLogin} = require('../controllers/user');
const router = express.Router();


// sign Up router
router.post("/",handleUserSignup);

// login route

router.post("/login",handleUserLogin);


module.exports = router;