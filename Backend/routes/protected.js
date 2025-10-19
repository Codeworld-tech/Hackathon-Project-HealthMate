const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();


function auth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ msg: "No token provided" });

  const token = authHeader.split(" ")[1]; 
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; 
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Invalid token" });
  }
}


router.get("/", auth, (req, res) => {
  res.json({ msg: "Token valid", userId: req.user.id });
});

module.exports = router;
