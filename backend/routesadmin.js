const express = require("express");
const router = express.Router();
const Tx = require("../models/Transaction");
const User = require("../models/User");

router.post("/approve", async (req,res)=>{
  const tx = await Tx.findById(req.body.id);
  tx.status = "approved";
  await tx.save();

  if(tx.type === "deposit"){
    await User.findByIdAndUpdate(tx.userId, {
      $inc: { balance: tx.amount }
    });
  }

  if(tx.type === "withdraw"){
    await User.findByIdAndUpdate(tx.userId, {
      $inc: { balance: -tx.amount }
    });
  }

  res.json({msg:"approved"});
});

module.exports = router;