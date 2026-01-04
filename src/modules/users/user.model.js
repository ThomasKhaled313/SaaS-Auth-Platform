const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
    {
        tenantId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Tenant',
            reuired: true,
            index: true
        },
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            lowercase: true
        },
        password: {
            type: String,
            required: true
        },
        role: {
            type: String,
            enum: ['owner', 'admin', 'member'],
            default: 'member'
        },
        isActive: {
            type: Boolean,
            default: true
        }
    }, 
    {
        timestamps: true
    }
);

userSchema.index({tenantId: 1, email: 1}, {unique: true});

userSchema.pre('save', async function (next){
    if(!this.isModified('password')) return next();

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = function (enteredPassword) {
    return bcrypt.compare(enteredPassword, this.password);
}

userSchema.set('toJSON', {
  transform: function (doc, ret) {
    delete ret.password;
    return ret;
  }
});

userSchema.statics.findByTenant = function (tenantId, filter = {}) {
    return this.find({tenantId, ...filter})
}

userSchema.statics.findOneByTenant = function (tenantId, filter = {}) {
    return this.findOne({ tenantId, ...filter});
}

module.exports = mongoose.model('User', userSchema);