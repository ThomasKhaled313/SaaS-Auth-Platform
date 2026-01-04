const allowedRoles = (...allowedRoles) => {
    return (req, res, next) => {
        const userRole = req.body.role;

        if(!allowedRoles.includes(userRole)){
            return res.status(403).json({ message: "Forbidden"})
        }

        next();
    }
}

module.exports = allowedRoles;