const db=require('../config/Database')
const modelFonction=require('../models/FonctionModel')

exports.getFonction=(req,res)=>{
    modelFonction.getFonction((err,result)=>{
        if (err)console.error("erreur",err)
        return res.json({'row':result})
    })
        
}
exports.getSalarieFonctions=(req,res)=>{
    modelFonction.getSalarieFonction((err,result)=>{
        if (err) console.error("erreur",err) 
        return res.json({'row':result})
    })
        
}
exports.getFonctionById=(req,res)=>{
    let id=req.params.id
    modelFonction.getFonctionById(id,(err,result)=>{
        if (err) {
            console.error("erreur",err)
            return
        }
        res.json(result)
    })
        
}

exports.createFonction=(req,res)=>{
    
    let newData={ 
        sal_id:req.body.sal_id ,
        f_nom:req.body.f_nom
         
    }
    modelFonction.createFonction(newData,(err,result)=>{
        if (err) throw err 
        res.json({msg:"Enregistrement avec succes"})
    })
}
exports.updateFonction=(req,res)=>{
    let updatedata={
        titre:req.body.titre,
        sal_id:req.body.sal_id,
        montant:req.body.montant
        
         
    }
     
    let id=req.params.id
    modelFonction.updateFonction(id,updatedata,(err,result)=>{
        if (err) throw err
        res.json({msg:"modification avec succes"})
    })
}
exports.deleteFonction=(req,res)=>{
    let id=req.params.id
    modelFonction.deleteFonction(id,(err,result)=>{
        if (err) {
            console.error("erreur",err)
            return
        }
        res.json(result)
    })
}
