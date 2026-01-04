const tenantService = require('./tenant.service');

const createTenant = async (req, res) => {
    try {
        const { name, slug} = req.body;
        if(!name || !slug) {
            return res.status(400).json({ message: "Name and slug are required"})
        }

        const tenant = await tenantService.createTenant({name, slug});
        res.status(201).json(tenant)
    } catch (error) {
        res.status(400).json( {message: error.message})
    }
}

const findTenantBySlug = async (req, res) => {
    try {
        const { slug } = req.body;
        console.log(slug);
        
        if(!slug) {
            return res.status(400).json({ message: "Slug is required"})
        }
        const tenant = await tenantService.findTenantBySlug(slug);
        res.status(200).json(tenant)
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

module.exports = {
    createTenant,
    findTenantBySlug
}