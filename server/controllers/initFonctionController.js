const db=require('../config/Database')
const modelInitFonction=require('../models/initFonctionModel')

exports.getInitFonction=(req,res)=>{
    modelInitFonction.getInitFonction((err,result)=>{
        if (err) {
            console.error("erreur",err)
            return
        }
        res.json({'row':result})
    })
        
}
exports.getInitFonctionById=(req,res)=>{
    let id=req.params.id
    modelInitFonction.getInitFonctionById(id,(err,result)=>{
        if (err) {
            console.error("erreur",err)
            return
        }
        res.json(result)
    })
        
}

exports.createInitFonction=(req,res)=>{
    let newData={
        ifnom:req.body.nom,
         
    }
    modelInitFonction.createInitFonction(newData,(err,result)=>{
        if (err) throw err 
        res.json({msg:"Enregistrement avec succes"})
    })
}
exports.updateInitFonction=(req,res)=>{
    let updatedata={
        nom:req.body.nom,
    }
     
    let id=req.params.id
    modelInitFonction.updateInitFonction(id,updatedata,(err,result)=>{
        if (err) throw err
        res.json({msg:"modification avec succes"})
    })
}
exports.deleteInitFonction=(req,res)=>{
    let id=req.params.id
    modelInitFonction.deleteInitFonction(id,(err,result)=>{
        if (err) {
            console.error("erreur",err)
            return
        }
        res.json(result)
    })
}
