const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
   title : {
    type : String,
    required : [true,'title is require']
   },
   content : {
    type : String,
    required : [true,'content is require']
   },
   userId : {
    type : mongoose.Schema.Types.ObjectId,
    ref : 'User',
    required : [true,'userId is require']
   },
    comments : []
},{
    timestamps : true
},{
    toJSON : {virtuals : true},
    toObject : {virtuals : true}
});

module.exports = mongoose.model('Post', postSchema);