const dataServices = require('../services/data.service');

async function Path1(req, res){
    // VALIDATE TOKEN
    const jwt = req.query.jwt;

    try {
        const dataPath1 = await dataServices.Path1(jwt);
        if (dataPath1.error) return res.status(500).json(dataPath1);
        res.status(200).json(dataPath1);
    } catch (error) {
        console.log(error); // DEBUG ERROR Visible in the Terminal
        return res.status(500).json({'error':'Internal Server Error at data/path1'});
    }
}
async function Path2(req, res){
    // VALIDATE TOKEN
    const jwt = req.query.jwt;

    try {
        const dataPath2 = await dataServices.Path2(jwt);
        if (dataPath2.error) return res.status(500).json(dataPath2);
        res.status(200).json(dataPath2);
    } catch (error) {
        console.log(error); // DEBUG ERROR Visible in the Terminal
        return res.status(500).json({'error':'Internal Server Error at data/path2'});
    }
}
async function Path3(req, res){
    // VALIDATE TOKEN
    const jwt = req.query.jwt;

    try {
        const dataPath3 = await dataServices.Path3(jwt);
        if (dataPath3.error) return res.status(500).json(dataPath3);
        res.status(200).json(dataPath3);
    } catch (error) {
        console.log(error); // DEBUG ERROR Visible in the Terminal
        return res.status(500).json({'error':'Internal Server Error at data/path3'});
    }
}

module.exports = {
    Path1,
    Path2,
    Path3,
};