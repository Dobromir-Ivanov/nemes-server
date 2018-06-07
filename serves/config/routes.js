var controllers = require('../controllers');
//const {  } = require('rxjs');

module.exports = function(app){

    app.get('/progress', controllers.nemes.getIndesignFileProgress);

    app.get('/nemes', controllers.nemes.getIndesignStatus);
    app.post('/nemes', 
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