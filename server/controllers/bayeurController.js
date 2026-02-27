const db=require('../config/Database')
const modelBayeur=require('../models/bayeurModel')

exports.getBayeur=(req,res)=>{
    modelBayeur.getBayeur((err,result)=>{
        if (err) {
            console.error("erreur",err)
            return
        }
        res.json({'row':result})
    })
        
}
exports.getBayeurById=(req,res)=>{
    let id=req.params.id
    modelBayeur.getBayeurById(id,(err,result)=>{
        if (err) {
            console.error("erreur",err)
            return
        }
        res.json(result)
    })
        
}

exports.createBayeur=(req,res)=>{
    let newData={
        nom:req.body.nom,
        prenom:req.body.prenom,
        grade:req.body.grade
         
    }
    modelBayeur.createBayeur(newData,(err,result)=>{
        if (err) throw err 
        res.json({msg:"Enregistrement avec succes"})
    })
}
exports.updateBayeur=(req,res)=>{
    let updatedata={
        nom:req.body.nom,
        prenom:req.body.prenom,
        grade:req.body.grade,
         
    }
     
    let id=req.params.id
    modelBayeur.updateBayeur(id,updatedata,(err,result)=>{
        if (err) throw err
        res.json({msg:"modification avec succes"})
    })
}
exports.deleteBayeur=(req,res)=>{
    let id=req.params.id
    modelBayeur.deleteBayeur(id,(err,result)=>{
        if (err) {
            console.error("erreur",err)
            return
        }
        res.json(result)
    })
}
