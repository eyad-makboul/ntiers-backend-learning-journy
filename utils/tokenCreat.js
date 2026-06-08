const jwt = require('jsonwebtoken');

const generatetoken =(userData)=>{
  return jwt.sign(userData,process.env.SECRET_KEY,{expiresIn:'1h'});
};

module.exports=generatetoken;