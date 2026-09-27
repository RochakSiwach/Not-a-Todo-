const jwt = require('jsonwebtoken')

const isAuth = (req, res, next) => {
  console.log("Auth middleware is running");

  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized user",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("Decoded:", decoded);

    req.user = decoded;

    next();
  } catch (error) {
    console.log(
      "Something is wrong in token part",
      error.name,
      error.message
    );

    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};

module.exports = { isAuth };

