 const router = require('express').Router()
const InitFonctionController=require('../controllers/initFonctionController')

router.get('/' ,InitFonctionController.getInitFonction)
 .get('/:id' ,InitFonctionController.getInitFonctionById)
 .post('/addInitFonct',InitFonctionController.createInitFonction)
 .put('/edit/:id',InitFonctionController.updateInitFonction)

 

module.exports  = router