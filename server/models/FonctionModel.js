const db=require('../config/Database')
exports.getFonction=function(callback){
    // db.query("SELECT * FROM Fonction",callback)
    db.query("select \
    salarie.nom,\
    salarie.prenom,\
    fonction.id,\
    fonction.f_nom,\
    salarie.salbase\
    from  salarie,fonction \
    where salarie.id=fonction.sal_id",callback)
}
exports.getSalarieFonction=(callback)=>{
    let sql="select  Fonction.id,\
            Fonction.titre,\
            Fonction.montant,\
            Fonction.sal_id,\
            salarie.nom,\
            salarie.prenom,\
            salarie.salbase,\
            (salarie.salbase+Fonction.montant) as tot\
        from salarie,Fonction\
        where salarie.id=Fonction.sal_id"
    db.query(sql,callback)
}
//getBy
exports.getFonctionById=(id,callback)=>{
    let sql="SELECT * FROM Fonction WHERE id=?"
    db.query(sql, [id],callback)
}
//post
exports.createFonction=(newFonction,callback)=>{
    let sql="INSERT INTO Fonction SET ?"
    db.query(sql,newFonction,callback)
}
//put
exports.updateFonction=(id,updateFonction,callback)=>{
    let sql="UPDATE Fonction SET ? WHERE id=?"
    db.query(sql,[updateFonction,id],callback)

}
//delete
exports.deleteFonction=(id,callback)=>{
    let sql="DELETE FROM Fonction WHERE id=?"
    db.query(sql,[id],callback)
}
//get BY
exports.getFonctionById=(id,callback)=>{
    let sql="SELECT * FROM Fonction WHERE id=?"
    db.query(sql,[id],callback)
}

