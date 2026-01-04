const User = require('../users/user.model');
const Tenant = require('../tenants/tenants.model');
const { signToken } = require('../../utils/jwt');

const login = async ({tenantId, email, password}) => {
    const user = await User.findOneByTenant(tenantId,{
        email,
        isActive: true
    });

    if(!user) {
        throw new Error('Invalid credentials')
    }

    const comparePass = await user.comparePassword(password);
    if(!comparePass){
        throw new Error('Invalid credentials')
    }

    return user;
}

const signupTenant = async ({tenantName, tenantSlug, name, email, password}) => {
    const existingTenant = await Tenant.findOne({ slug: tenantSlug});
    if(existingTenant){
        throw new Error('Tenant slug alreadyexists');
    }

    const tenant = await Tenant.create({
        name: tenantName,
        slug: tenantSlug,
        plan: "free"
    });

    const user = await User.create({
        tenantId: tenant._id,
        name,
        email,
        password,
        role: 'owner'
    });

    const token = signToken({
        userId: user._id,
        tenantId: tenant._id,
        role: user.role
    })

    return { tenant, user, token};
}

module.exports = {
    login,
    signupTenant
}