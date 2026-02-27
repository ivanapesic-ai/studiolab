const jwtServices = require('./jwt.service');
const {userExists} = require('./user.db.service');
const MapsServicesDB = require('./maps.db.service');
const MegatronServices = require('./megatron.service');

async function uploadMap(title, content, jwt){
    const tokenIsValid = await jwtServices.jwtIsValid(jwt);
    if (!tokenIsValid) return {'error':'Invalid Token','code':'InvalidToken'};
    const decoded = await jwtServices.decodeJwt(jwt);
    const email = decoded.user;
    const exists = await userExists(email);
    if (!exists) return {'error':'Invalid User'};

    const titleExists = await MapsServicesDB.mapExists(email, title);
    if (titleExists) return {'message':'Warning: Title is being used by another map','code':'TitleExists'};

    // TODO: TextToGraph to get Location
    const graphResponse = await MegatronServices.TextToGraph({content, email});
    const location = graphResponse.location;

    // Create Map
    // const url = 'https://megatron.headai.com/analysis/TextToGraph/TextToGraph_UfDS0pSfV91665386635280.json';
    const url = location;
    const creationWasSuccesful = await MapsServicesDB.createMap({user:email,title,url});

    if (!creationWasSuccesful) return {'error':'An error occured creating the custom Map'};

    return {
        message:'Map Created Succesfully',
        location:location
    };
}

module.exports = {
    uploadMap,
}