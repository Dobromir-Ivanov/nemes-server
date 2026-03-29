const fs = require('fs'),
    path = require('path'),
    rootPath = path.normalize(__dirname + '/../../');

var fileLogs = rootPath + 'logs.log';

module.exports = {
    setIndesignStatus: function(status){
        var data = fs.readFileSync(fileLogs, 'utf8');
        var jsonData = JSON.parse(data);
    
        if(jsonData != undefined && jsonData.indesigExecution != undefined){
            jsonData.indesigExecution = status;
        } else {
            jsonData = {
                indesigExecution: status
            }
        }
        
        console.log('Set InDesig status: ' + status);
        fs.writeFileSync(fileLogs, JSON.stringify(jsonData));
    },

    saveFileName: function(nameFile){
        var data = fs.readFileSync(fileLogs, 'utf8');
        var jsonData = JSON.parse(data);
    
        if(jsonData != undefined && jsonData.fileName != undefined){
            jsonData.fileName = nameFile;
        } else {
            jsonData = {
                fileName: nameFile
            }
        }
        
        console.log('Save file name: ' + nameFile);
        fs.writeFileSync(fileLogs, JSON.stringify(jsonData));
    }
}