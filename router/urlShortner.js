const express= require("express");
const router = express.Router();
const {handleGenerateNewShortUrl, handleRedirectUrl, handleGetAnalytics} = require("../controller/urlShortner")



router.post("/", handleGenerateNewShortUrl )


router.get("/analytics/:shortId", handleGetAnalytics)

router.get("/:shortId", handleRedirectUrl)

module.exports = router;