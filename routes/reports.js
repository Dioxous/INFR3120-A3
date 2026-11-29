var express = require('express');
var router = express.Router();

var Report = require('../models/report.js');

//get reports page
router.get('/', async(req, res, next) => {
    try{
        const allReports = await Report.find();
        res.render('reports/all', {
            title: 'Reports',
            allReports: allReports
        });
    }
    catch(err){
        console.error(err);
        res.render('error', {
            message: err.message,
            error: 'Error on server',
            title: 'Error'
        });
    }
});

//get add page
router.get('/add', async(req, res, next) => {
    try{
        res.render('reports/add', {
            title: 'Add'
        })
    }
    catch(err){
        console.error(err);
        res.render('error', {
            message: err.message,
            error: 'Error on server',
            title: 'Error'
        });
    }
});

//create new report item in database
router.post('/add', async(req, res, next) => {
    try{
        let newReport = Report({
            "road": req.body.road,
            "type": req.body.type,
            "impact": req.body.impact,
            "description": req.body.description,
            "status": req.body.status
        });

        Report.create(newReport).then(() => {res.redirect('/reports')});
    }
    catch(err){
        console.error(err);
        res.render('error', {
            message: err.message,
            error: 'Error on server',
            title: 'Error'
        });
    }
});

//get edit page
router.get('/edit/:id', async(req, res, next) => {
    try{
        const id = req.params.id;
        const editReport = await Report.findById(id);
        res.render('reports/edit', {
            title: 'Edit',
            Report: editReport
        });
    }
    catch(err){
        console.error(err);
        res.render('error', {
            message: err.message,
            error: 'Error on server',
            title: 'Error'
        });
    }
});

//update edited item
router.post('/edit/:id', async(req, res, next) => {
    try{
        let id = req.params.id;
        let updatedReport = Report({
            "_id": id,
            "road": req.body.road,
            "type": req.body.type,
            "impact": req.body.impact,
            "description": req.body.description,
            "status": req.body.status
        });

        Report.findByIdAndUpdate(id, updatedReport).then(() => {res.redirect('/reports')});
    }
    catch(err){
        console.error(err);
        res.render('error', {
            message: err.message,
            error: 'Error on server',
            title: 'Error'
        });
    }
});

//delete item
router.get('/delete/:id', async(req, res, next) => {
    try{
        let id = req.params.id;
        Report.deleteOne({_id:id}).then(() => {res.redirect('/reports')});
    }
    catch(err){
        console.error(err);
        res.render('error', {
            message: err.message,
            error: 'Error on server',
            title: 'Error'
        });
    }
})

module.exports = router;