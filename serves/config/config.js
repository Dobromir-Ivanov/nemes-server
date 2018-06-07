var path = require('path'),
    rootPath = path.normalize(__dirname + '/../../'),
    PORT = 3017;

module.exports = {
    development:{
        rootPath: rootPath,
        port: process.env.PORT || PORT
    },
    production: {
        rootPath: rootPath,
        port: process.env.PORT || PORT
    }
};
