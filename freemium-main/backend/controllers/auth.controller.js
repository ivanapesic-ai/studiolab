const authServices = require('../services/auth.service');

async function login(req, res){
    if (req.body == null) return res.status(500).json({'error':'Empty Body'})

    const {
        email = null,
        password = null,
    } = req.body;

    try {
        const loginResult = await authServices.login(email,password);        
        return res.status(200).json(loginResult);
    } catch (error) {
        console.log(error); // DEBUG ERROR Visible in the Terminal
        return res.status(500).json({'error':'Internal Server Error at Login'});
    }
}


async function logout(req, res){
    if (req.body == null) return res.status(500).json({'error':'Empty Body'})

    const {
        username = null,
    } = req.body;

    try {
        const logoutResult = authServices.logout(username);   
        return res.status(200).json({'message':'Logout was Succesful'});
    } catch (error) {
        console.log(error); // DEBUG ERROR Visible in the Terminal
        return res.status(500).json({'error':'Internal Server Error at Logout'});
    }    
}


async function signup(req, res){
    const {
        username,
        password,
    } = req.body;

    try {
        const signupResult = await authServices.signup(req.body);
        res.status(200).json(signupResult);
    } catch (error) {
        console.log(error); // DEBUG ERROR Visible in the Terminal
        return res.status(500).json({'error':'Internal Server Error at SignUp'});
    }
}

async function verify(req,res){
    const {
        token
    } = req.query;

    try {
        const results = await authServices.verify(token);
        if (results.error){
            return res.status(500).json(results);
        }
        return res.status(200).json(results);
    } catch (error){
        console.log(error); // DEBUG ERROR Visible in the Terminal
        return res.status(500).json({'error':'Internal Server Error at Verify Account'});
    }
}

async function sendVerification(req,res){
    const {
        token
    } = req.query;

    try {
        const results = await authServices.sendVerification(token);
        if (results.error){
            return res.status(500).json(results);
        }
        return res.status(200).json(results);
    } catch (error){
        console.log(error); // DEBUG ERROR Visible in the Terminal
        return res.status(500).json({'error':'Internal Server Error at Send Verification Email'});
    }
}

module.exports = {
    login,
    logout,
    signup,
    verify,
    sendVerification,
};