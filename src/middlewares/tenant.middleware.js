const Tenant = require('../modules/tenants/tenants.model');

const resolveTenant = async (req, res, next) => {
    try {
        const tenantSlug = req.header('X-Tenant')

        if(!tenantSlug){
            return res.status(400).json({ message: 'X-tenant header is required'})
        }

        const tenant = await Tenant.findOne({
            slug: tenantSlug,
            isActive: true
        })

        if(!tenant){
            return res.status(404).json({ message: 'Tenant not found'});
        }

        req.tenant = tenant;
        next();
    } catch (error) {
        next(error);
    }
}

module.exports = resolveTenant;