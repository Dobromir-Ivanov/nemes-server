var express = require('express'),
    bodyParser = require('body-parser'),
    timeout = require('connect-timeout'),
    fileUpload = require('express-fileupload');

module.exports = function(app, config){
    
    app.set('view engine', 'pug');
    app.set('views', config.rootPath + '/public/view');
    
    app.use(fileUpload());
    app.use(bodyParser.json({ limit: '50mb' }));
    app.use(bodyParser.urlencoded({extended: true}));

    app.use(express.static(config.rootPath + '/public'));

    //app.use(timeout(60000));
};