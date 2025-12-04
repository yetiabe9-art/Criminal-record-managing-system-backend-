
 const Case = require("../model/caseModel");
 // let create an API 

 exports.createCase = async(req,res)=>{
    try {
        const userId = res.locals.id;
        let data = req.body;
   const createCase = await Case.create(data);
   return  res.status(200).json({
    message:"created a case",createCase});
        
    } catch (error) {
        console.log("error happing ",error)
         return res.status(500).json({
            message:"error happing",error:error.message})
        
    }   

 }
 // edit the case 
 exports.editCase = async(req,res)=>{
    try { 
        const userId = res.locals.id;
        let data = req.body;
        let filter = {_id:req.params.id};
        if (userRole === "admin") {
      filter.userId = userId;
    }
        const editCase = await Case.findByIdAndUpdate(filter,data,{new:true});
        return res.status(200).json({message:"edit the case",editCase})

    } catch (error) {
        console.log("there is error",error)
         return res.status(500).json({message:"error is happend ",error:error.message})

 }
}
 exports.getCase = async(req,res)=>{
    try {
        const userId = res.locals.id;
        let id = req.params.id;
        const getcase = await Case.find();
        return res.status(200).json({ message:
            "all the list of case ",getcase
        })


    } catch (error) {
        console.log("there is error",error)
        return res.status(500).json({message:"error happend ",error:error.message})
        
    }
 }

