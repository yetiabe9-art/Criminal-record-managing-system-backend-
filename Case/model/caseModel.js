const { Schema, model}= require("mongoose");

 const caseSchema = new Schema (
    {
    ComplainerFullName:{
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
  
    Region:{
        type:String,
        required:true

    },
   SuspectorFullName:{
        type:String,
        required:true

   },
    SuspectorAge:{
        type:Number,
        required:true

   },
    SuspectorAddress:{
        type:String,
        required:true

   },

    CrimeType:{
        type:String,
        required:true

    },
    File:{
        type:String,
        required:true
    },
     Description:{
        type:String,
        required:true
    }

 }

 )

 const Case = model("case",caseSchema);
  module.exports = Case;