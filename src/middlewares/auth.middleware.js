const { verifyToken } = require('../utils/jwt');

const auth = (req, res, next) => {
    try {
        const header = req.header('Authorization');

        if(!header || !header.startsWith('Bearer ')){
            return res.status(401).json({ message: "Unauthorized"})
        }

        const token = header.split(' ')[1];
        const decoded = verifyToken(token);

        if(decoded.tenantId != req.tenant._id.toString()){
            return res.status(403).json({ message: 'Tenant mismatch'});
        }

        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ messgae: 'Invalid or expired token'})
    }
}

module.exports = {
    auth
}