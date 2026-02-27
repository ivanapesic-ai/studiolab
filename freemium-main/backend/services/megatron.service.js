const axios = require('axios');
const FormData = require('form-data');

const {getUserData} = require('./user.db.service');
const jwtServices = require('./jwt.service');

async function Scorecard(params){
    const {
        map_url_1 = "",
        map_url_2 = "",
        legend_1 = "",
        legend_2 = "",
        jwt = "",
    } = params;

    const jwtDetails = jwtServices.decodeJwt(jwt);
    const email = jwtDetails.user;
    const token = (await getUserData(email)).token;

    const url = "https://megatron.headai.com/Scorecard"
    const config = {
        params: {
            map_url_1,
            map_url_2,
            legend_1, 
            legend_2,
            token: token,
            update: true,
        }
    }

    const response = await axios.get(url, config);
    return response.data;
}

async function SkillsCompass(params){
    const {
        namespace = "",
        skills = [],
        completed = [],
        mandatory = [],
        interests = [],
        jwt = "",
    } = params;

    const jwtDetails = jwtServices.decodeJwt(jwt);
    const email = jwtDetails.user;
    const token = (await getUserData(email)).token;

    var request = []
    if (skills.length == 0){
        request = ['zpd','language=en'];
    } else {
        // request = ['match','language=en'];
        request = ['zpd','language=en'];
    }

    const data = {
        namespace, skills, request, completed, mandatory, interests
    }
    
    const dataStr = JSON.stringify(data);
    const url = "https://megatron.headai.com/Utils"
    const config = {
        params: {
            action: 'skills_compass',
            output: 'json',
            token: token,
            data: dataStr,
        }
    };

    const response = await axios.get(url, config);
    return response.data;
}

// Generate token for user to use our APIs
async function GenerateToken(email) {
    const url = "https://megatron.headai.com/Utils"
    const params = {
        action: 'create_token',
        company: email,
        token: process.env.HEADAI_TKN_CREATOR,
        output: 'json',
    }

    const response = await axios.get(url, {params});
    return response.data;
}

async function TextToGraph(params){
    const {
        language = 'en',
        content = '',
        email = '',
    } = params;

    const token = (await getUserData(email)).token;

    const url = 'https://megatron.headai.com/TextToGraph';

    const apiParams = {
        ontology: 'headai',
        text: content,
        output: 'json',
        language: language,
        token: token,
    }

    const response = await axios.get(url, {params:apiParams});

    return response.data;
}

async function DocumentToText(file, token){
    const params = {
        file: file,
        token: token,
    };

    const formData = new FormData();
    formData.append('file',file.buffer, file.originalname);
    formData.append('token',token);

    const url = 'https://megatron.headai.com/Utils?action=document_to_text';
    const response = await axios.post(url, formData, { headers:formData.getHeaders()});

    return response.data;
}

module.exports = {
    Scorecard,
    SkillsCompass,
    GenerateToken,
    TextToGraph,
    DocumentToText,
};