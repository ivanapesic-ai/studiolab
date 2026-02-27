const megatronServices = require('../services/megatron.service');
const jwtServices = require('../services/jwt.service');

async function scorecard(req, res){
    const paramNames = [
        'map_url_1',
        'map_url_2',
        'legend_1',
        'legend_2',
        'jwt',
    ];

    for (let i = 0; i < paramNames.length; i++) {
        const paramName = paramNames[i];
        const value = req.query[paramName];
        if (typeof(value) !== "string" || value.length == 0) return res.status(400).json({'error':`Bad Request at Compass - Invalid Value for Parameter '${paramName}'`});
    }

    const jwtIsValid = jwtServices.jwtIsValid(req.query.jwt);
    if (jwtIsValid == false){
        return res.status(500).json({'error':'Your Jwt Token is not valid'});
    }
    
    try {
        const params = req.query;
        const results = await megatronServices.Scorecard(params);
        res.status(200).json(results);
    } catch (error) {
        console.log(error); // DEBUG ERROR Visible in the Terminal
        return res.status(500).json({'error':'Internal Server Error at Scorecard'});
    }
}

async function compass(req, res){
    const paramNames = [
        'namespace','jwt',
    ];

    for (let i = 0; i < paramNames.length; i++) {
        const paramName = paramNames[i];
        const value = req.body[paramName];
        if (typeof(value) !== "string" || value.length == 0) return res.status(400).json({'error':`Bad Request at Compass - Invalid Value for Parameter '${paramName}'`});
    }

    const arrayParams = [
        'interests','skills',
    ];

    for (let i = 0; i < arrayParams.length; i++) {
        const paramName = arrayParams[i];
        const value = req.body[paramName];
        if (!Array.isArray(value)) req.body[paramName] = undefined;
    }

    const jwtIsValid = jwtServices.jwtIsValid(req.body.jwt);
    if (jwtIsValid == false){
        return res.status(500).json({'error':'Your Jwt Token is not valid'});
    }

    try {
        const params = req.body;
        const results = await megatronServices.SkillsCompass(params);
        if (results.error) return res.status(500).json(results);
        return res.status(200).json(results);
    } catch (error) {
        console.log(error); // DEBUG ERROR Visible in the Terminal
        return res.status(500).json({'error':'Internal Server Error at Compass'});
    }
}

async function document_to_text(req, res){
    try {
        const token = req.token;
        const file = req.file;
        const results = await megatronServices.DocumentToText(file, token);
        if (results.error) return res.status(500).json(results);
        res.status(200).json(results);
    } catch (error) {
        console.log(error); // DEBUG ERROR Visible in the Terminal
        return res.status(500).json({'error':'Internal Server Error at DocumentToText'});
    }
}

module.exports = {
    scorecard,
    compass,
    document_to_text,
};