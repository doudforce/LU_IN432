const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function getUserByEmail(email) {
  return await User.findOne({ email: email });
}

findAllUsers = async () => {
  return await User.find();
};

createUser = async (userData) => {
  const hashedPassword = await bcrypt.hash(userData.password, 10);
  userData.password = hashedPassword;
  const user = new User(userData);
  return await user.save();
}

async function loginUser(email,password){
    const targetUser = await getUserByEmail(email);

    if(!targetUser)
        return -1;//not found

    const isMatch = await bcrypt.compare(password,targetUser.password);

    if(!isMatch)
        return -2; //wrong password

    const token = await jwt.sign({email:email , role:targetUser.role , _id:targetUser._id},process.env.JWT_SECRET_KEY);

    return token ; 

}


module.exports = {
  getUserByEmail,
  findAllUsers,
  createUser,
  loginUser
};