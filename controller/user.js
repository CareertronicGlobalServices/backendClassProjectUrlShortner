const user = require("../model/userSchema");

async function handleUserSignup(req, res){
    const {name, username, email, password} =req.body
    console.log(name, username, email, password)


    await user.create({
        name, username, email, password
    
    });
    return res.json("SIgnup")
};

module.exports={handleUserSignup}