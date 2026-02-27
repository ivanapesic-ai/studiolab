const { createAccount, credentialsAreValid } = require('./user.service');
const { userIsVerified, verifyUser, updateToken } = require('./user.db.service');

const UserDbServices = require('./user.db.service');
const JwtServices = require('./jwt.service');
const { send_token_by_email, send_verification_email } = require('./email.service');
const { GenerateToken } = require('./megatron.service');

async function login(email, password){
    const valid = await credentialsAreValid(email, password);
    if (valid !== true) return {'error':'Your credentials are invalid','code':'InvalidCredentials'};
    const token = await JwtServices.createToken(email);

    const response = {
        ok: true,
        token,
    };

    return response;
}

async function logout(username){
    console.log(`Logout user=${username}`)
}

async function signup(userData){
    const message = await createAccount(userData);

    if (message === null || message.error != null) return message;

    const email = userData.email;
    const token = await JwtServices.createToken(email);

    const response = {
        ok:true, token
    }

    return response;
}

async function verify(token){
    const tokenIsValid = await JwtServices.jwtIsValid(token);
    if (!tokenIsValid) return {'error':'Invalid Token','code':'InvalidToken'};
    const decoded = await JwtServices.decodeJwt(token);
    const email = decoded.user;
    
    const isVerified = await userIsVerified(email);
    if (isVerified) return {'message':'User is already verified','code':'AlreadyVerified'};

    // TODO: Generate new Token
    const headaiToken = (await GenerateToken(email)).data.token;
    
    // Set new Token in the Database
    var updateTokenWasSuccesful = await updateToken(email, headaiToken);
    if (!updateTokenWasSuccesful) return {'error':'An error ocurred generating a custom token for the user', 'code':'InternalError'};

    const verifyUserWasSuccesful = await verifyUser(email);
    if (!verifyUserWasSuccesful){
        return {'error':'An error occured verifying the user','code':'InternalError'};
    }
    
    // Send new Token by e-mail
    send_token_by_email(email, headaiToken);

    return {'message':'Account was verified succesfully'};
}

async function sendVerification(token){
    const tokenIsValid = await JwtServices.jwtIsValid(token);
    if (!tokenIsValid) return {'error':'Invalid Token','code':'InvalidToken'};
    const decoded = await JwtServices.decodeJwt(token);
    const email = decoded.user;
    
    const isVerified = await userIsVerified(email);
    if (isVerified) return {'message':'User is already verified','code':'AlreadyVerified'};
    
    // Re-Send Verification E-mail
    const succesful = await send_verification_email(email);
    if (succesful === true){
        return {'message':'Verification was sent succesfully'};
    } else {
        return {'error':'An error ocurred sending the verification-email'};
    }
}

const authenticateQuery = async (req, res, next) => {
    try {
        const { jwt } = req.query;
        const isValid = JwtServices.jwtIsValid(jwt);
        if (!isValid) return res.status(401).json({'error':'Unauthorized. Your Token is not Valid','code':'InvalidToken'});
        const decoded = JwtServices.decodeJwt(jwt);
        const user = decoded.user;
        const token = (await UserDbServices.getUserData(user)).token;
        req.user = user;
        req.token = token;
        next();
    } catch (error) {
      res.status(400).json({
        message: `Authentication Error: ${error.message}`,
      });
    }
};

const authenticateBody = async (req, res, next) => {
    try {
        const { jwt } = req.body;
        const isValid = JwtServices.jwtIsValid(jwt);
        if (!isValid) return res.status(401).json({'error':'Unauthorized. Your Token is not Valid','code':'InvalidToken'});
        const decoded = JwtServices.decodeJwt(jwt);
        const user = decoded.user;
        const token = (await UserDbServices.getUserData(user)).token;
        req.user = user;
        req.token = token;
        next();
    } catch (error) {
      res.status(400).json({
        message: `Authentication Error: ${error.message}`,
      });
    }
};

module.exports = {
    login,
    logout,
    signup,
    verify,
    authenticateQuery,
    authenticateBody,
    sendVerification,
};