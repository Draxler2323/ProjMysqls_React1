 const router = require('express').Router()
const BayeurController=require('../controllers/bayeurController')

router.get('/' ,BayeurController.getBayeur)
 .get('/:id' ,BayeurController.getBayeurById)
 .post('/add',BayeurController.createBayeur)
 .put('/edit/:id',BayeurController.updateBayeur)

 

module.exports  = router