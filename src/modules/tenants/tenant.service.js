const Tenant = require('./tenants.model');

const createTenant = async ({name, slug}) => {
    const existing = await Tenant.findOne({slug});
    if(existing) {
        throw new Error('Tenant already exists');
    }

    const tenant = await Tenant.create({ name, slug});
    return tenant;
}

const findTenantBySlug = async (slug) => {
    return Tenant.findOne({slug, isActive: true});
}

module.exports = {
    createTenant,
    findTenantBySlug
}