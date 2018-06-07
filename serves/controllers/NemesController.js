var path = require('path'),
    rootPath = path.normalize(__dirname + '/../../');

var exec = require('child_process').execFile;
var fs = require('fs');
var findRemoveSync = require('find-remove');

// InDesign : localhost (Dodi)
var executablePath = 'C:\\Program Files (x86)\\Adobe\\Adobe InDesign CS6\\InDesign.exe';

// InDesign : http://192.168.1.15:3017 (Magnieto)
//var executablePath = "E:\\Indesign CS6\\Adobe InDesign CS6\\InDesign.exe";

var directoryJsonFiles = rootPath + 'files-meneger/input-json-files/';
var directoryIndesignFiles = rootPath + 'files-meneger/output-indesign-files/';
var directoryTemporaryFiles = rootPath + 'files-meneger/temp/';

var indesignFilePogress = 'C:\\nemes-server\\progress-indesign-file.log';
var nameCurentFile = null;

module.exports = {

    createJsonFile: function (req, res, next) {
        console.log('Process is started ....');
        setIndesignStatus(true);

        var fileData = req.body;
        nameCurentFile = fileData.nameFile;
        var fileContent = fileData.contentFile;

        if (nameCurentFile != undefined && fileContent != undefined) {
            var jsonFile = JSON.stringify(fileContent);

            // save curent json file
            curentJsonFile = directoryJsonFiles + nameCurentFile + '.json';

            fs.writeFile(curentJsonFile, jsonFile, function (err) {
                if (err){
                    console.log(err);
                }
                console.log('File Json is saved .');
                next();
            });
        } else {
            console.log( "Not exist key {nameFile: '', contentFile: {}}");
        }
    },

    runExe: function(req, res, next) {
        console.log("Run Indesign ..");
        exec(executablePath, function(err, data) {
            next();                    
        });
    },

    getIndesignConetnFile: function(req, res, next){
        var curentIndesignFile = directoryIndesignFiles + nameCurentFile + '.indd';

        fs.readFile(curentIndesignFile, function(err, data) {
            res.writeHead(200, {'Content-Type': 'application/octet-stream'});
            res.write(data);
            nameCurentFile = null;

            console.log('Return Indesig content ...');
            //res.end();

            next();
        });
    },

    removedAllFiles: function(req, res, next){
	    console.log('Remove all files from directoryes ....');

        var directoryes = [
            directoryJsonFiles, 
            directoryIndesignFiles,
            directoryTemporaryFiles
        ];

        for (let i = 0; i < directoryes.length; i++) {
            const directory = directoryes[i];

            findRemoveSync(directory,  {
				files:  nameCurentFile,
				extensions: ['.indd', '.json']
				});
        }

        setIndesignStatus(false);
        console.log('Process is finished.');
		res.end();
    },

    getIndesignStatus(req, res, next){
        var data = fs.readFileSync(__dirname + '/../../logs.log');
        var respons = {
            indesigExecution: JSON.parse(data).indesigExecution
        };
        
        res.send(JSON.stringify(respons));
    },

    getIndesignFileProgress(req, res, next){
        var data = null;

        while(!!!data){
            data = fs.readFileSync(indesignFilePogress, 'utf8');
        }
        
        res.send(data);
    }
}

function setIndesignStatus(status){
    var data = fs.readFileSync(__dirname + '/../../logs.log', 'utf8');
    var jsonData = JSON.parse(data);

    if(jsonData != undefined && jsonData.indesigExecution != undefined){
        jsonData.indesigExecution = status;
    } else {
        jsonData = {
            indesigExecution: status
        }
    }
    
    console.log('Set InDesig status: ' + status);
    fs.writeFileSync(__dirname + '/../../logs.log', JSON.stringify(jsonData));
}