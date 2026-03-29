const fs = require('fs'),
    path = require('path'),
    rootPath = path.normalize(__dirname + '/../../');

var fileLogs = rootPath + 'logs.log';
var fileprogressIndesign = rootPath + 'progress-indesign-file.log';

module.exports = {
    logsFile: function(){
        var data = fs.readFileSync(fileLogs, 'utf8');
        var jsonData = JSON.parse(data);

        jsonData.indesigExecution = false;
        jsonData.fileName = '';

        console.log('Logs file is reset.');
        fs.writeFileSync(fileLogs, JSON.stringify(jsonData));
    },

    progressIndesignFile: function(){
        var data = fs.readFileSync(fileprogressIndesign, 'utf8');
        var jsonData = JSON.parse(data);
        
        jsonData.value = 0;
        
        console.log('Progress indesign file is reset.');
        fs.writeFileSync(fileprogressIndesign, JSON.stringify(jsonData));
    }
}