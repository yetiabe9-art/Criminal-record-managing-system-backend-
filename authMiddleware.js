 const jwt = require("jsonwebtoken");
const { decode } = require("punycode");
 require("dotenv").config();
 exports.auth = (req,res,next)=>{
    try {
          const header = req.headers.authorization;
    if(!header)
        return res.status(401).json({error:"no token provided "});
        const token = header.split(" ")[1];
        const secret = process.env.SECRET;
        const decoded = jwt.verify(token,secret);
        res.locals.id = decoded.id;
        res.locals.role = decoded.role;
        next();

        
    } catch (error) {
        console.log(object)
        return res.status(401).json({ error: "Invalid or expired token" });
        
    }   
    
 }