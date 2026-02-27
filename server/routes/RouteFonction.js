 const router = require('express').Router()
const FonctionController=require('../controllers/FonctionController')

router.get('/' ,FonctionController.getFonction)
 .get('/:id' ,FonctionController.getFonctionById)
 .post('/add',FonctionController.createFonction)
 .put('/edit/:id',FonctionController.updateFonction)
 .get('/sal/Fonction' ,FonctionController.getSalarieFonctions)

 

module.exports  = router