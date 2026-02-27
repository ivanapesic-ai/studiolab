const jwt = require('jsonwebtoken');

const DataPath1 = require('../constants/path1.data');
const DataPath2 = require('../constants/path2.data');
const DataPath3 = require('../constants/path3.data');
const JwtServices = require('../services/jwt.service');

const MapsServicesDB = require('../services/maps.db.service');

async function Path1(jwt){
    const tokenIsValid = JwtServices.jwtIsValid(jwt);
    if (!tokenIsValid) return {'error':'Your Token is Invalid','code':'InvalidToken'};

    const tokenData = JwtServices.decodeJwt(jwt);
    const user = tokenData.user;
    
    const data = DataPath1.getClonedData();

    // TODO: Validate with the DB if user is Pro
    const userIsPro = false;
    if (userIsPro === false) hideProMaps(data);

    // Add Custom Maps to list of results
    const customMaps = await MapsServicesDB.getMaps(user);
    addCustomMaps(data.base_maps, customMaps);

    return data;
}

async function Path2(jwt){
    const tokenIsValid = JwtServices.jwtIsValid(jwt);
    if (!tokenIsValid) return {'error':'Your Token is Invalid','code':'InvalidToken'};

    const tokenData = JwtServices.decodeJwt(jwt);
    const user = tokenData.user;

    const data = DataPath2.getClonedData();
    // TODO: Validate with the DB if user is Pro
    const userIsPro = false;
    if (userIsPro === false) hideProMaps(data);

    // Add Custom Maps to list of results
    const customMaps = await MapsServicesDB.getMaps(user);
    addCustomMaps(data.base_maps, customMaps);

    return data;
}

async function Path3(jwt){
    const tokenIsValid = JwtServices.jwtIsValid(jwt);
    if (!tokenIsValid) return {'error':'Your Token is Invalid','code':'InvalidToken'};

    const tokenData = JwtServices.decodeJwt(jwt);
    const user = tokenData.user;

    const data = DataPath3.getClonedData();
    // TODO: Validate with the DB if user is Pro
    const userIsPro = false;
    if (userIsPro === false) hideProMaps(data);

    // Add Custom Maps to list of results
    const customMaps = await MapsServicesDB.getMaps(user);
    addCustomMaps(data.base_maps, customMaps);

    return data;
}

function addCustomMaps(maps, customMaps){
    for (let i = 0; i < customMaps.length; i++) {
        const {title, url} = customMaps[i].dataValues
        const map = {
            key: title,
            text: title,
            value: url,
            disabled: false
        };
        maps.push(map);   
    }
}

function hideProMaps(data){
    const {
        recommendation_sources,
        base_maps,
        top_maps,
    } = data;

    for (let i = 0; i < top_maps.length; i++) {
        const map = top_maps[i];
        if (map.disabled === true) map.value = '';
    }

    for (let i = 0; i < base_maps.length; i++) {
        const map = base_maps[i];
        if (map.disabled === true) map.value = '';
    }

    for (let i = 0; i < recommendation_sources.length; i++) {
        const source = recommendation_sources[i];
        if (source.disabled === true) source.value = '';
    }
}


module.exports = {
    Path1,
    Path2,
    Path3,
};