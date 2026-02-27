const db = require('../models');

const userExists = async (email) => {
    const results = await db.user_auth.findOne({
        where: {email:email}
    });

    const exists = (results != null);
    return exists;
}

const userIsVerified = async (email) => {
    try {
        const results = await db.user_auth.findOne({
            where: {email:email}
        });
        const isVerified = (results.dataValues.verified == true);
        return isVerified;
    } catch (error) {
        console.log(error);
    }
    return false;
}


const verifyUser = async (email) => {
    try {
        await db.user_auth.update({
            verified: true,
        },{
            where: {email:email}
        });            
    } catch (error) {
        return false;
    }
    return true;
}

const updateToken = async (email, token) => {
    try {
        await db.user_auth.update({
            token: token,
        },{
            where: {email:email}
        });            
    } catch (error) {
        return false;
    }
    return true;
}

const createUser = async (data) => {
    const {
        email, hash, salt,
        first_name, last_name, company,
        title, country, awareness_description,
    } = data;

    try {
        const result_auth = await db.user_auth.create({
            email, hash, salt
        });
        const result_details = await db.user_details.create({
            email, first_name, last_name, company, title, country, awareness_description,
        });
        return true;
    } catch (error) {
        console.error(error.message);
        return false;
    }
}

const getUserData = async (email) => {
    try {
        const result = await db.user_auth.findOne({
            where:{email:email},
        });
        if (result == null) return null;
        return result.dataValues;
    } catch (error) {
        console.error(error.message);
        return null;
    }
}

module.exports = {
    createUser,
    userExists,
    getUserData,
    userIsVerified,
    verifyUser,
    updateToken,
}