const DB = require("../config/restaurants");
const jwt = require("jsonwebtoken");

const AuthService = {
  getAllUsers: () => {
    return DB.USERS;
  },

  signJWT: (user) => {
    const secret = process.env.JWT_SECRET_KEY;
    const token = jwt.sign(user, secret, {
      expiresIn: "1h",
    });

    return token;
  },

  validateJWT: (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer")) {
      return res.status(401).send("Access denied. No token provided");
    }

    const token = authHeader.split(" ")[1];
    const secret = process.env.JWT_SECRET_KEY;

    jwt.verify(token, secret, (err, user) => {
      if (err) {
        return res.status(401).send("Invalid token");
      }
      req.user = user;
      next();
    });
  },

  validateAdmin: (req, res, next) => {
    if (!req.user) {
      throw new Error("No active user found");
    }

    if (req.user.type !== "PowerUser") {
      return res.status(403).send("Action forbidden");
    }

    next();
  },
};

module.exports = AuthService;
