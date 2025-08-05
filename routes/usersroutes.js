const express = require('express');
const router = express.Router();
const User = require('../models/users');

//getting all users


router.get('/users', async (req, res) => {
    try {
        const users = await User.find({});
        res.render('userslist', { users });
    } catch (err) {
        res.send('users not found');
    }
});


//reading one user
router.get('/updateuser/:id', async(req, res) => {
   try{
const toupdate = await User.findOne({_id: req.params.id})
res.render('updateuse', {user: toupdate})
   }catch(error){
res.status(400).send('user not picked')
   }
})

//updating user
router.post('/updateuser', async(req, res) => {
   try{
await User.findByIdAndUpdate({_id: req.query.id}, req.body)
res.redirect('/users')
   }catch(error){
res.status(400).send('user not updated')
   }
})




//delete from table
router.post('/deleteuser', async(req, res) => {
   try{
 await User.deleteOne({_id:req.body.id})
res.redirect('/users')
   }catch(error){
res.status(400).send('unable to delete')
console.log('unable to delete')
   }
})



module.exports = router;