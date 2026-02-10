const express= require("express");
const router = express.Router();
const {handleUserSignup, handleUserLogin}= require("../controller/user")





router
    .route("/signup")
    .get((req, res)=>{
        return res.render("Signup");
    })
    .post(handleUserSignup);


router
    .route("/login")
    .get((req, res)=>{
        return res.render("login")
    })
    .post(handleUserLogin)

router.get("/logOff", (req, res)=>{
    return res.render("logedOff")
})


module.exports = router;