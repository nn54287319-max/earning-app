const express = require("express");
const router = express.Router();
const Tx = require("../models/Transaction");

router.post("/deposit", async (req,res)=>{
  const tx = await Tx.create({...req.body, type:"deposit"});
  res.json(tx);
});

router.post("/withdraw", async (req,res)=>{
  const tx = await Tx.create({...req.body, type:"withdraw"});
  res.json(tx);
});

module.exports = router;