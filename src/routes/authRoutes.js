const express = require("express");
const router = express.Router();
const User = require("../models/user.jsx");

router
  .get("/", async (req, res) => {
    const users = await User.find();
    console.log(users);
    res.json(users);
  })
  .post("/", async (req, res) => {
    try {
      const body1 = req.body;

      const alreadexistUser = await User.find({ name: body1.name });
      // if (alreadexistUser.length > 0) {
      //   res.status(400).send("User already exist !");
      // } else {
        console.log("body", body1);
        const users = await User.create(body1);
        res.json(users);
      // }
    } catch (error) {
      res.status(400).json({message:"Sometime went wrong",error});
    }
  })

  .put("/", async (req, res) => {
    const {useID,name,phone} = req.body;

    try {
    const users = await User.findByIdAndUpdate(useID,{name,phone},{returnDocument:"after"});
    console.log("update",users)
    res.json({message:"update", users});

}
catch(error){
      res.status(400).json("Sometime went wrong");

}
})

  .delete("/", async (req, res) => {
    const useID = req.body;

    try {
      const users = await User.findOneAndDelete(useID);
      res.json({ message: "delete successful", users });
    } catch (error) {
      res.status(400).json("Sometime went wrong");
    }
  });

module.exports = router;
