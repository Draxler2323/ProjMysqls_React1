const db=require('../config/Database')
exports.getSalarie=function(callback){
    // db.query("SELECT * FROM salarie",callback)
    db.query("SELECT \
        id,\
        UPPER(nom) as nom,\
        prenom,\
        salbase\
     FROM Salarie",callback)
}
//get 

//getBy
exports.getSalarieById=(id,callback)=>{
    let sql="SELECT * FROM salarie WHERE id=?"
    db.query(sql, [id],callback)
}
//post
exports.createSalarie=(newSalarie,callback)=>{
    let sql="INSERT INTO salarie SET ?"
    db.query(sql,newSalarie,callback)
}
//put
exports.updateSalarie=(id,updateSalarie,callback)=>{
    let sql="UPDATE salarie SET ? WHERE id=?"
    db.query(sql,[updateSalarie,id],callback)

}
//delete
exports.deleteSalarie=(id,callback)=>{
    let sql="DELETE FROM salarie WHERE id=?"
    db.query(sql,[id],callback)
}
//get BY
exports.getSalarieById=(id,callback)=>{
    let sql="SELECT * FROM salarie WHERE id=?"
    db.query(sql,[id],callback)
}

