const express = require('express')
const router = express.Router()

router.get('/farmerdash', (req,res)=>{
    res.render('farmerDash')
})

router.get('/farmerreg', (req,res)=>{
    res.render('customerReg')
})





module.exports = router