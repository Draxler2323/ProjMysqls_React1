 const router = require('express').Router()
const PrimeController=require('../controllers/PrimeController')

router.get('/' ,PrimeController.getPrime)
 .get('/:id' ,PrimeController.getPrimeById)
 .post('/add',PrimeController.createPrime)
 .put('/edit/:id',PrimeController.updatePrime)
 .get('/sal/prime' ,PrimeController.getSalariePrimes)

 

module.exports  = router