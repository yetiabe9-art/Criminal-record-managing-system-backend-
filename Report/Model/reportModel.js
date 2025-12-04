 const {Schema, model} = require("mongoose");

  const reportSchema = new Schema(
    {
             firstname:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
        required:true

    },
    Gender:{
        type:String,
        required:true
    },
    Age:{
    type:Number,
        required:true
    },
    Telephone:{
        type:String,
        required:true

    },
    Occupation:{
        type:String,

    },
    Region:{
        type:String,
        required:true

    },
    Location:{
        type:String,
        required:true

    },
    CrimeType:{
        type:String,
        required:true

    },
    Desciption:{
        type:String,
        required:true
        

    }

    }
  )
   const Report = model("report", reportSchema);
   module.exports=Report;