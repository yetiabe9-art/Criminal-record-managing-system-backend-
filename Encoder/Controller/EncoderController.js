const { createSecretKey } = require("crypto");
const Encoder = require("../Model/EncoderModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.createAccount = async(req,res)=>{
   try {
    let {firstName,lastName,email, password, role} = req.body; 
    const hashedPassword = await bcrypt.hash(password,10);

    const createdAccount = await Encoder.create({firstName,lastName,email,password:hashedPassword,role});
    return res.status(201).json({message:"user is created successfully",createdAccount});
   } catch (error) {
    console.log("error happeing ",error);
     return res.status(500).json({message:"server error",error:error.message})
   } 
}
 exports.loginAccount = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await Encoder.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User is not found" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Your password is incorrect" });
    }
   const secret = process.env.SECRET;
    const token = jwt.sign(
      { id: user._id, role: user.role },
      secret,
      { expiresIn: "7d" }
    );
    res.json({
      message: "Login successfully",
      user,
      token
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server has error", message: error.message });
  }
};

 exports.getAccount = async(req,res)=>{
    try {
         const getAccount = await Encoder.findById(req.params.id);
         res.json("my accoutn",getAccount);
        
    } catch (error) {
            res.json((error)=>console.log("not authorized"))
     
        
    }
}
exports.editAccount = async(req,res)=>{
    try {
         const editAccount = await Encoder.findByIdAndUpdate(req.params.id,req.body,{new:true})
    res.json("edit your profile",editAccount)
        
    } catch (error) {
         res.json((error)=>console.log("not authorized"))

        
    }
   
}

// delete an account by admin


//police
// login page
 // create reports
 // get reports 
