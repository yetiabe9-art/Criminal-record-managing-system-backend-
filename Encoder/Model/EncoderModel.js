 
  const {Schema,model}= require("mongoose");

   const EncoderSchema = new Schema(
    {
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
     type:String,
        required:true,
   },
    role:{
    type:String,
    enum:["admin","Encoder"],
        required:true,
    }
    }

   )

    const Encoder = model("encoder",EncoderSchema);

    module.exports = Encoder;