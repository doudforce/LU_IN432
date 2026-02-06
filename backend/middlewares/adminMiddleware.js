const jwt = require("jsonwebtoken");

function isAdmin(req, res, next) { 
    let tokenHeader = req.headers['authorization'];
    if (!tokenHeader) {
    return res.status(401).json({ message: "Missing token" });
  }

  tokenHeader = tokenHeader.replace(/Bearer\s*/gi, '').trim();
  //const token = tokenHeader.split(" ")[1];
  let decoded;

  decoded = jwt.verify(tokenHeader, process.env.JWT_SECRET_KEY);
  
  if (decoded.role !== "ADMIN") {
    return res.status(403).json({ message: "Admin access only" });
  }
  next();
}

module.exports = isAdmin;
