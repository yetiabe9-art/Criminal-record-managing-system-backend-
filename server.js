  require("dotenv").config();
 const express = require("express");
 const mongoose = require("mongoose");
 const reportRouter = require("../backend/Report/Router/reportRouter")
 const EncoderRouter = require("./Encoder/Router/EncoderRouter")
 const caseRouter = require("./Case/Router/caseRouter");

  const app = express();

 const mongoDb = process.env.DBURL;
   mongoose.connect(mongoDb)
           .then(()=>console.log("db connected"))
           .catch((error)=>console.log(error));

app.use(express.json());
app.use("/report",reportRouter);
app.use("/Encoder",EncoderRouter);
app.use("/Case",caseRouter);

 const PORT = process.env.PORT;
 app.listen(PORT,()=>console.log("the server is running in the port 8000"))
 