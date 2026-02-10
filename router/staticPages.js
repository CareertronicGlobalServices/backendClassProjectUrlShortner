const express= require("express");
const {getAllUrls} = require("../controller/urlShortner")
const {handleUserLogout} = require("../controller/user")
const router = express.Router();


router.get("/", (req, res)=>{
    return res.render("login");
});

router.get("/home2", getAllUrls)
router.get("/logedOff", handleUserLogout);

module.exports = router;