const jwt = require('jsonwebtoken');
const User = require('../models/User');
const JWT_SECRET = process.env.JWT_SECRET || "super_secret_key";

exports.authenticate = async (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token)
        return res.status(401).json({ success: false, message: "Unauthorized, token missing" });

    try {
        const decoded = jwt.verify(token, JWT_SECRET);

        const user = await User.findById(decoded.id);

        if (!user)
            return res.status(401).json({ success: false, message: "User not found" });

        req.user = user;   // keep full user object only

        next();

    } catch (err) {
        return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }
};


exports.authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ success: false, message: "Forbidden: Access denied" });
        }
        next();
    };
};