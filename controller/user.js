const USER = require("../model/userSchema");
const {v4: uuidv4}= require("uuid");
const {setUser}= require("../services/auth")


async function handleUserSignup(req, res){
    const {name, username, email, password} =req.body
    console.log(name, username, email, password)


    await USER.create({
        name, username, email, password
    
    });
    return res.redirect("/user/login")
};

async function handleUserLogin(req, res){
    const {email, password}= req.body;
    const user = await USER.findOne({email, password});
    console.log(user);
    if(!user) return res.render("login", {error: 
        Invalid});

    const sessionId = uuidv4();
    console.log(sessionId);
    setUser(sessionId, user);
    res.cookie("uid", sessionId,{
        httpOnly :true,
        path: "/",

        
    })

    return res.redirect("/home2");
}

async function handleUserLogout(req, res){
    const sessionId = req.cookies?.uid
        if (sessionId){
        deleteUser(sessionId)
    }

    res.clearCookie("uid")
    return res.redirect("/user/login");

}

module.exports={handleUserSignup, handleUserLogin, handleUserLogout};