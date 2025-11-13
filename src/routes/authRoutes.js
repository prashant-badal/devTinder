const express=require('express')
const router =express.Router()
const User=require('../models/user.jsx')

router.use( async(req,res)=>{
    const users=await User.find();
    console.log(users)
    res.json(users)
})

module.exports=router