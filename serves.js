var express = require('express');

// cmd set NODE_ENV=development or production
var env = process.env.NODE_ENV || 'development';
var app = express();

var config = require('./serves/config/config')[env];

require('./serves/config/express')(app, config);
require('./serves/config/routes')(app);


const server = app.listen(config.port);
server.timeout = 3600000; // 1h
//server.timeout = 60000;
//app.listen(config.port);
console.log("Work environment: " + env);
console.log("Servece runing on port: " + config.port);