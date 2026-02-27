 const router = require('express').Router()
const SalarieController=require('../controllers/SalarieController')

router.get('/' ,SalarieController.getSalarie)
 .get('/:id' ,SalarieController.getSalarieById)
 .post('/addsalarie',SalarieController.createSalarie)
 .put('/edit/:id',SalarieController.updateSalarie)

 

module.exports  = router