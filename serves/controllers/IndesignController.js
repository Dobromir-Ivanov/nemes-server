const fs = require('fs'),
    os = require('os'),
    path = require('path'),
    rootPath = path.normalize(__dirname + '/../../');

var indesignFilePogress = rootPath + 'progress-indesign-file.log';
var fileLogs = rootPath + 'logs.log';

module.exports = {
    getFileProgress(req, res, next){
        var data = null;
        var respons = null;
        var dataValue = null;

        while(!!!data){
            data = fs.readFileSync(indesignFilePogress, 'utf8');
        }
		var progressValue = JSON.parse(data);
        var percentValue = parseInt((progressValue.value / progressValue.limit) * 100);
        
        if(percentValue == 100){
            dataValue = {
                progress: percentValue,
                status: "TERMINATE"
            }
        }else {
            dataValue  = {
                progress: percentValue,
                status: "EXECUTE"
            }
        }

        
        respons = 'data: '+ JSON.stringify(dataValue) + os.EOL;
        respons += 'retry: 1000' + os.EOL;
        respons += os.EOL;
        
        res.send(respons);
    },

    getExecutionStatus(req, res, next){
        var data = fs.readFileSync(fileLogs);
        var respons = {
            indesigExecution: JSON.parse(data).indesigExecution
        };
        
        res.send(JSON.stringify(respons));
    },

    getExecutionFile(req, res, next){
        var data = fs.readFileSync(fileLogs);
        var respons = {
            fileName: JSON.parse(data).fileName
        };
        
        res.send(JSON.stringify(respons));
    }
}