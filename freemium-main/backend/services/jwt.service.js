const jwt = require('jsonwebtoken');
const jwt_decode = require('jwt-decode');

const {getUserData} = require('./user.db.service');

const EXPIRE_TIME_TOKEN = '7d';
const EXPIRE_TIME_VERIFICATION_TOKEN = '24h';

async function createToken(email){
    const userData = await getUserData(email);
    const isVerified = userData.verified;
    const headaiToken = userData.token;
    const tokenData = {user:email, verified:isVerified, headaiToken};
    const tokenSeed = process.env.JWT_SEED;
    const tokenExpireTime = { expiresIn: EXPIRE_TIME_TOKEN };
    const token = jwt.sign(tokenData, tokenSeed, tokenExpireTime);
    return token;
}

function createJwtForAccountVerification(email){
    const tokenData = {user:email}
    const tokenSeed = process.env.JWT_SEED;
    const tokenExpireTime = { expiresIn: EXPIRE_TIME_VERIFICATION_TOKEN };
    const token = jwt.sign(tokenData, tokenSeed, tokenExpireTime);
    return token;
}

function decodeJwt(token){
    const decoded = jwt_decode(token);
    return decoded;
}

function jwtIsValid(token){
    if (token == null) return false;
    if (typeof(token) !== 'string') return false;
    if (token.length == 0) return false;
    
    const tokenSeed = process.env.JWT_SEED;
    try {
        jwt.verify(token, tokenSeed);
        /**   Expiration is automatically handled by jwt.verify   **/
        // const expireDate = content.exp*1000;
        // var dateNow = new Date();
        // const isExpired = (expireDate < dateNow.getTime())
        // if (isExpired) return false;
    } catch (error) {
        return false;
    }
    return true;
}

module.exports = {
    createToken,
    decodeJwt,
    createJwtForAccountVerification,
    jwtIsValid,
}
