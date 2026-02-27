const db=require('../config/Database')
exports.getPrime=function(callback){
    // db.query("SELECT * FROM Prime",callback)
    db.query("SELECT \
        id,\
        UPPER(titre) as titre,\
        sal_id\
     FROM prime",callback)
}
exports.getSalariePrime=(callback)=>{
    let sql="select  prime.id,\
            prime.titre,\
            prime.montant,\
            prime.sal_id,\
            salarie.nom,\
            salarie.prenom,\
            salarie.salbase,\
            (salarie.salbase+prime.montant) as tot\
        from salarie,prime\
        where salarie.id=prime.sal_id"
    db.query(sql,callback)
}
//getBy
exports.getPrimeById=(id,callback)=>{
    let sql="SELECT * FROM Prime WHERE id=?"
    db.query(sql, [id],callback)
}
//post
exports.createPrime=(newPrime,callback)=>{
    let sql="INSERT INTO Prime SET ?"
    db.query(sql,newPrime,callback)
}
//put
exports.updatePrime=(id,updatePrime,callback)=>{
    let sql="UPDATE Prime SET ? WHERE id=?"
    db.query(sql,[updatePrime,id],callback)

}
//delete
exports.deletePrime=(id,callback)=>{
    let sql="DELETE FROM Prime WHERE id=?"
    db.query(sql,[id],callback)
}
//get BY
exports.getPrimeById=(id,callback)=>{
    let sql="SELECT * FROM Prime WHERE id=?"
    db.query(sql,[id],callback)
}

