const mongoose = require('mongoose');

const refreshTokenSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        token : {
            type: String,
            required: true,
            unique: true
        },

        expiresAt: {
            type: Date,
            required: true
        },

        isRevoked: {
            type: Boolean,
            default: false
        },

        createdByIp: String,
        revokedByIp: String
    },
    { timestamps: true }
);

refreshTokenSchema.index({ expiresAt: 1 }, { expiresAfterSeconds: 0 });

module.exports = mongoose.model('RefreshToken', refreshTokenSchema)