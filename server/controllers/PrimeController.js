const db=require('../config/Database')
const modelPrime=require('../models/PrimeModel')

exports.getPrime=(req,res)=>{
    modelPrime.getPrime((err,result)=>{
        if (err)console.error("erreur",err)
        return res.json({'row':result})
    })
        
}
exports.getSalariePrimes=(req,res)=>{
    modelPrime.getSalariePrime((err,result)=>{
        if (err) console.error("erreur",err) 
        return res.json({'row':result})
    })
        
}
exports.getPrimeById=(req,res)=>{
    let id=req.params.id
    modelPrime.getPrimeById(id,(err,result)=>{
        if (err) {
            console.error("erreur",err)
            return
        }
        res.json(result)
    })
        
}

exports.createPrime=(req,res)=>{
    
    let newData={
        titre:req.body.titre,
        montant:req.body.montant,
        sal_id:req.body.sal_id 
         
    }
    modelPrime.createPrime(newData,(err,result)=>{
        if (err) throw err 
        res.json({msg:"Enregistrement avec succes"})
    })
}
exports.updatePrime=(req,res)=>{
    let updatedata={
        titre:req.body.titre,
        sal_id:req.body.sal_id,
        montant:req.body.montant
        
         
    }
     
    let id=req.params.id
    modelPrime.updatePrime(id,updatedata,(err,result)=>{
        if (err) throw err
        res.json({msg:"modification avec succes"})
    })
}
exports.deletePrime=(req,res)=>{
    let id=req.params.id
    modelPrime.deletePrime(id,(err,result)=>{
        if (err) {
            console.error("erreur",err)
            return
        }
        res.json(result)
    })
}
