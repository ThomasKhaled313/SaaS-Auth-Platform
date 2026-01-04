const userService = require('./user.service');

const createUser = async (req, res) => {
    try {
        const { name, email, password, role} = req.body;
        const tenantId = req.tenant._id;

        if(!tenantId || !name || !email || !password){
            return res.status(400).json({ message: 'Missing required fields'});
        }

        const user = await userService.createUser({tenantId,name,email,password,role});

        res.status(201).json(user)
    } catch (error) {
        res.status(400).json({ message: error.message});
    }
}

const listUsers = async (req, res) => {
    const users = await userService.listUsers(req.tenant._id);
    res.json(users);
}

module.exports = {
    createUser,
    listUsers
}