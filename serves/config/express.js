var express = require('express'),
    bodyParser = require('body-parser'),
    timeout = require('connect-timeout'),
    fileUpload = require('express-fileupload');

module.exports = function(app, config){
    
    app.set('view engine', 'pug');
    app.set('views', config.rootPath + '/public/view');
	
	// Add headers
	
	app.use(function (req, res, next) {

		// Website you wish to allow to connect
		res.setHeader('Access-Control-Allow-Origin', 'http://192.168.1.7');

		// Request methods you wish to allow
		res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');

		// Request headers you wish to allow
		res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type');

		// Set to true if you need the website to include cookies in the requests sent
		// to the API (e.g. in case you use sessions)
		res.setHeader('Access-Control-Allow-Credentials', true);
		
		// Pass to next layer of middleware
		next();
	});
	app.use('/indesign/progress', function (req, res, next) {

		res.setHeader('Content-Type', 'text/event-stream');
		res.setHeader('Cache-Control', 'no-cache');
		
		// Pass to next layer of middleware
		next();
	});
    app.use(fileUpload());
    app.use(bodyParser.json({ limit: '50mb' }));
    app.use(bodyParser.urlencoded({extended: true}));

    app.use(express.static(config.rootPath + '/public'));
};