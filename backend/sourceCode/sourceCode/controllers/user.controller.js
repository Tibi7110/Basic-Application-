const bcrypt = require("bcrypt");

const AuthService = require("../services/auth.service");

const UserController = {
  loginUser: async (req, res) => {
    const userData = req.body;
    const users = AuthService.getAllUsers();

    const user = users.find((currentUser) => {
      return currentUser.username === userData.username;
    });

    //This is without bcrypt
    if (!user || userData.password !== user.password) {
      return res.status(401).send("Invalid username or password.");
    }

    // This is with bcrypt
    // const passwordMatch = await bcrypt.compare(
    //   userData.password,
    //   user.password
    // );
    // if (!passwordMatch) {
    //   return res.status(401).send("Wrong credentials");
    // }

    let newUser = {
      username: user.username,
      type: user.type,
    };
    const token = AuthService.signJWT(newUser);

    res.status(200).json({
      message: "User logged in!",
      token,
    });
  },
};

module.exports = UserController;
