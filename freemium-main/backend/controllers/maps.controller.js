const mapsServices = require('../services/maps.service');

async function upload(req,res){
    const {
        title, content ,jwt
    } = req.body;

    try {
        const results = await mapsServices.uploadMap(title, content, jwt);
        if (results.error){
            return res.status(500).json(results);
        }
        return res.status(200).json(results);
    } catch (error){
        console.log(error); // DEBUG ERROR Visible in the Terminal
        return res.status(500).json({'error':'Internal Server Error at Verify Account'});
    }
}

module.exports = {
    upload,
}