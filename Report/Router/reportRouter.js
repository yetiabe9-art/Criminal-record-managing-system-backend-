const express = require("express");

const {getReport, createReport, editReport, deletedReport} = require("../controller/reportContoller");

router = express.Router();

router.post("/",createReport);
router.get("/",getReport);
router.patch("/:id",editReport);
router.delete("/:id",deletedReport);

module.exports = router;