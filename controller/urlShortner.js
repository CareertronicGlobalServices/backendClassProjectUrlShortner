const urlModel = require("../model/urlShortner")
const shortId = require("short-id")
const mongoose = require("mongoose")



async function handleGenerateNewShortUrl(req, res){
    const body = req.body
    console.log(body);
    if(!body.url){
        return res.status(400) .json({msg: "url is required"});
    }
    const generateShortId= shortId.generate();
    console.log(generateShortId);
    await urlModel.create({
        shortId: generateShortId,
        redirectUrl :body.url,
        visitHistory: []
    })

    return res.json({id: generateShortId})
}


async function handleRedirectUrl(req, res){
        const shortId = req.params.shortId;
        // const URL = await mongoose.model("url").findOne({shortId});
        // console.log(URL.redirectUrl);
         console.log(shortId);
         
        const entry = await urlModel.findOneAndUpdate({shortId},{
    $push: {
             visitHistory: {timestamp: Date.now()}
         }

      }
     );
        
            if(!entry) return res.status(404).send("URL not found");
        res.redirect(entry.redirectUrl);
        }

// async function updateVisitHistory(req, res) {
//      const shortId = req.params.shortId;
//      const entry = await urlModel.findOneAndUpdate({shortId},{
//         $push: {
//             visitHistory: {timestamp: Date.now()}
//         }

//      }
//     );
//     res.redirect(entry.redirectUrl)
// }
async function handleGetAnalytics(req , res){
    const shortId = req.params.shortId;
    const result =  await urlModel.findOne({shortId});
    console.log(result)
    return res.json({
        totalClick : result.visitHistory.length,
        analytics:result.visitHistory,
    })

}

async function getAllUrls(req, res){
    const allUrls = await urlModel.find({})
    return res.render("home2", {allUrls})
}
module.exports = {handleGenerateNewShortUrl, handleRedirectUrl,handleGetAnalytics, getAllUrls}