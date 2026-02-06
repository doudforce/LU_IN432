const userService = require("../services/userService");

getAllUsers = async (req, res) => {
  try {
    console.log("Fetching all users from controller");
    const users = await userService.findAllUsers();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

createUser = async (req, res) => {
  try {
    console.log("Creating a new user from controller");
    const userData = req.body;
    const newUser = await userService.createUser(userData);
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


loginUser = async (req, res) => {
  try {
    console.log("Logging in user from controller");
    const { email, password } = req.body;
    const token = await userService.loginUser(email, password);

    if (token === -1) {
      return res.status(404).json({ message: "User not found" });
    }
    if (token === -2) {
      return res.status(401).json({ message: "Incorrect password" });
    }

    res.setHeader('Authorization','Bearer '+token);
    res.status(200).json({message:'login successful'});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
    getAllUsers,
    createUser,
    loginUser
}