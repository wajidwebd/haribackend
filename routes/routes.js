const express = require('express');
const routes = express.Router();
const modelfile = require('../model/model')

routes.get('/',(req,res)=>{
    res.send('backend code')
})


routes.post('/postingdata',async (req,res) => {
    const storedchecking = new modelfile(req.body);
    const testing= await storedchecking.save();
    res.json("data submitted successfully..")
})

routes.get("/reading",async (req,res) => {
    const totaldata = await modelfile.find();
    res.json(totaldata)
    
})

routes.put("/updatingdata/:id",async (req,res) => {
    const updatindata = await modelfile.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.json("data updated successfully")
})

routes.delete("/deletingdata/:id",async (req,res) => {
    const deleteddata = await modelfile.findByIdAndDelete(req.params.id);
    res.json("data deleted successfully")
})

module.exports = routes;