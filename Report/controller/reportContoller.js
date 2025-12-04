const Report = require ('../Model/reportModel');

// let create ApI

// create report 
exports.createReport = async(req,res)=>{
    try {
        let data = req.body;
    const createdReport = await Report.create(data); 
     return res.status(200).json({
      message: "New note created successfully",
      createdReport,
    });

        
    } catch (error) {
        res.json((error)=>console.log(" report is not created "))
            
    }   

}
//get report 
exports.getReport = async(req,res)=>{
    try {
         const viewReport = await  Report.find();
    return res.status(200).json({
        message:"view you reports ",viewReport
    });
        
    } catch (error) {
        console.log( "error retrieved reports" ,error);
        return res.status(500).json({
            message:"Failed to retrieve reports",
            error:error.message
        })
       
    }
   
}
// edit report 
exports.editReport = async(req,res)=>{
    // the id and the data the we wil updated 
     let id = req.params.id;
     let data = req.body;
     const editReports = await Report.findByIdAndUpdate(req.params.id,req.body,{new:true});
     return res.status(200).json({
        message:"edit your  reports ",editReports
     })
    
}
// delete report 
exports.deletedReport = async(req,res)=>{
    // only the id we need 

    let id = req.params.id
    const deletedReports = await Report.findByIdAndDelete(id);
    return res.status(200).json({
        message:"deleted the report",deletedReports
    });
}