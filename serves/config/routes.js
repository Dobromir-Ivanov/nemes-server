var controllers = require('../controllers');
//const {  } = require('rxjs');

module.exports = function(app){

    app.get('/indesign/progress', controllers.indesign.getFileProgress);

    app.get('/indesign/execution/file', controllers.indesign.getExecutionFile);
    app.get('/indesign/execution/status', controllers.indesign.getExecutionStatus);

    app.post('/indesign/create-file', 
        // step 1
        controllers.nemes.createJsonFile,

        // step 2
        controllers.nemes.runExe, 
        
        // step 3
        controllers.nemes.getIndesignConetnFile,

        // step 4
        controllers.nemes.removedAllFiles
    );

    app.get('*', function(req, res) {
        res.render('index');
        res.end();
    });
};