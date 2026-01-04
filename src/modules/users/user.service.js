const User = require('./user.model');

const createUser = async ({tenantId, name, email, password, role}) => {
    const user = await User.create({
        tenantId,
        name,
        email,
        password,
        role
    })

    return user;
}

const listUsers = async (tenantId) => {
  return User.findByTenant(tenantId);
};


module.exports = {
    createUser,
    listUsers
}