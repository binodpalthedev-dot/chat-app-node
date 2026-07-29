const jwt = require("jsonwebtoken");

exports.authenticate = async (req, res, next) => {
    const token = req.cookies?.token || req.headers?.authorization?.split(" ")[1];
    // console.log(req.cookies);
    if(!token) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized!"
        })
    }

    const verifiedUser = jwt.verify(token, process.env.JWT_SECRET);
    if(!verifiedUser) {
        return res.status(401).json({
            success: false,
            message: "Token Mismatched!"
        })
    }

    req.user = verifiedUser;
    next();

}