const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://dbone:dbone@cluster0.1vljvnr.mongodb.net/haricrud",{}).then(()=>{
    console.log('db connected');    
})

const mongodbfield = new mongoose.Schema({
    myname:String,
    myage:Number,
    myrole:String,
    myemail:String
})

const mongodbfieldexports = mongoose.model("collectiondata",mongodbfield);

module.exports = mongodbfieldexports;