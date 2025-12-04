
 const express = require("express");
 const {getCase,editCase,createCase}= require("../controller/caseController")
 const {auth} = require("../../authMiddleware")

  router= express.Router();

  router.patch("/:id",auth,editCase);
  router.get("/",auth,getCase);
  router.post("/",auth,createCase);

  module.exports = router;