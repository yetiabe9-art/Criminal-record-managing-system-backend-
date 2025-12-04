const express = require("express");
const {createAccount,getAccount, editAccount,loginAccount}= require("../Controller/EncoderController");
const {auth} = require("../../authMiddleware")
 
router = express.Router();
router.post("/",createAccount);
router.post("/login",loginAccount);
router.get("/:id",auth,getAccount);
router.patch("/:id",auth,editAccount);

module.exports= router;