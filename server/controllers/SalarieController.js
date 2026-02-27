const db=require('../config/Database')
const modelSalarie=require('../models/SalarieModel')

exports.getSalarie=(req,res)=>{
    modelSalarie.getSalarie((err,result)=>{
        if (err) {
            console.error("erreur",err)
            return
        }
        res.json({'row':result})
    })
        
}
exports.getSalarieById=(req,res)=>{
    let id=req.params.id
    modelSalarie.getSalarieById(id,(err,result)=>{
        if (err) {
            console.error("erreur",err)
            return
        }
        res.json(result)
    })
        
}

exports.createSalarie=(req,res)=>{
    let newData={
        nom:req.body.nom,
        prenom:req.body.prenom,
        salbase:req.body.salbase
         
    }
    modelSalarie.createSalarie(newData,(err,result)=>{
        if (err) throw err 
        res.json({msg:"Enregistrement avec succes"})
    })
}
exports.updateSalarie=(req,res)=>{
    let updatedata={
        nom:req.body.nom,
        prenom:req.body.prenom,
        salbase:req.body.salbase,
         
    }
     
    let id=req.params.id
    modelSalarie.updateSalarie(id,updatedata,(err,result)=>{
        if (err) throw err
        res.json({msg:"modification avec succes"})
    })
}
exports.deleteSalarie=(req,res)=>{
    let id=req.params.id
    modelSalarie.deleteSalarie(id,(err,result)=>{
        if (err) {
            console.error("erreur",err)
            return
        }
        res.json(result)
    })
}
