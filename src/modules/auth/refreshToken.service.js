const crypto = require('crypto');
const RefreshToken = require('./refreshToken.model');

const generateRefreshToken = async (user, ipAddress) => {
    const token = crypto.randomBytes(40).toString('hex');

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    const refreshToken = await RefreshToken.create({
        userId: user._id,
        token,
        expiresAt,
        createdByIp: ipAddress
    });

    return refreshToken;
}

module.exports = {
    generateRefreshToken
}