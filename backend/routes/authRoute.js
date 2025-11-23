// const router = require("express").Router()
// const {registerUserCtrl, loginUserCtrl} = require("../controllers/authController")
// // route register
// router.post("/register" , registerUserCtrl)
// // route log in
// router.post("/login" , loginUserCtrl)




// module.exports = router;
const express = require("express");
const router = express.Router();
const { registerUserCtrl, loginUserCtrl } = require("../controllers/authController");

// POST /api/auth/register
router.post("/register", registerUserCtrl);

// POST /api/auth/login
router.post("/login", loginUserCtrl);

module.exports = router;



