const db = require('../models');

const createMap = async (params) => {
    const {
        user, title, url
    } = params;

    try {
        const result_auth = await db.custom_maps.create({
            user, title, url
        });
        return true;
    } catch (error) {
        console.error(error.message);
        return false;
    }
}

const mapExists = async (user,title) => {
    const results = await db.custom_maps.findOne({
        where: {
            user: user,
            title: title,
        }
    });

    const exists = (results != null);
    return exists;
}

const getMaps = async (user) => {
    const results = await db.custom_maps.findAll({
        where: { user: user }
    });

    if (!Array.isArray(results)) return null;

    return results;
}

module.exports = {
    createMap,
    mapExists,
    getMaps,
}