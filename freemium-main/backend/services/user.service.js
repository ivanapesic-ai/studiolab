const crypto = require('crypto');

const {createUser, userExists, getUserData} = require('./user.db.service');

const emailServices = require('./email.service');

const ITERATIONS = 1000;
const KEY_LENGTH = 64;

async function createAccount(data){
    const {
        email, first_name, last_name, company,
        title, country, awareness_description,
        password,
    } = data;

    if (!emailIsValid(email)) return {error:"Invalid email"}
    if (!passwordIsValid(password)) return {error:"Invalid password"}

    const fields = ['first_name','last_name','company','title','country'];
    for (let i = 0; i < fields.length; i++) {
        const field = fields[i];
        const value = data[field];
        if (typeof(value) !== 'string'){
            return {error:"Invalid Value in Field",field:field}
        }
    }

    if (await userExists(email)){
        return { error:"User already exists", code:"UserAlreadyExists" };
    }

    // Create unique salt
    const salt = crypto.randomBytes(16).toString('hex');
    // Create Hash from salt and password
    const hash = encryptPassword(password,salt);

    data.salt = salt;
    data.hash = hash;

    const succesful = await createUser(data);

    if (!succesful) {
        const errorResponse = { error: "An error ocurred creating the user" }
        console.log(errorResponse, data);
        return errorResponse;
    } 

    // Send verification email to new user
    emailServices.send_verification_email(email);
    return { message: "User was created succesfully" };
}



function encryptPassword(password,salt){
    const hash = crypto.pbkdf2Sync(password, salt, ITERATIONS, KEY_LENGTH, `sha512`).toString(`hex`); 
    return hash;
}

async function credentialsAreValid(email,password){
    const userData = await getUserData(email);
    if (userData == null) return false;
    const salt = userData.salt;
    const realHash = userData.hash;
    const hash = encryptPassword(password,salt);
    const samePassword = (hash === realHash);
    return samePassword;
}

function emailIsValid(email){
    if (typeof(email) !== "string") return false;
    return true;
}

function passwordIsValid(password){
    if (typeof(password) !== "string") return false;
    return true
}

module.exports = {
    createAccount,
    credentialsAreValid,
}