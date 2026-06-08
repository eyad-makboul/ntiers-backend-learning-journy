const mongoose = require('mongoose');

const bcrypt = require('bcrypt')


const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : [true,'name is require']
    },
    email : {
        type : String ,
        required : [true, 'email is require ya polite'],
        unique : [true, 'email is already exist'],
        match: ['^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$', 'email is not valid']
    },
    password:{
        type: String,
        required : [true, 'password is require ya polite'],
        minlength : [6, 'password must be at least 6 characters']
    },
    confirmpassword:{
        type : String,
        required:[true,'confirm password'],
        select : false
    },
    role:{
        type : String,
        enum : ['user','admin','superadmin','editor','moderator','guest','contributor','subscriber','member','vip','premium','dev'],
        default : 'user'
    }
},{
    timestamps : true
});

userSchema.pre('save',async function(){
    if(this.password!==this.confirmpassword){
        throw new Error('password & confirmpassword not match');
    }
    this.password = await bcrypt.hash(this.password, 10)
    this.confirmpassword= undefined
});

userSchema.method.comparepassword= async function(password){
    return await bcrypt.compare(this.password,password)
}

module.exports = mongoose.model('User',userSchema);