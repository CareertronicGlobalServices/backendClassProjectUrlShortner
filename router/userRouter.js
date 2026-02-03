const express= require("express");
const router = express.Router();
const {handleUserSignup}= require("../controller/user")




router.post("/signup",handleUserSignup )
// router.get("/login", handleUserlogin)

module.exports = router;