const db=require('../config/Database')
exports.getBayeur=function(callback){
    // db.query("SELECT * FROM bayeur",callback)
    db.query("SELECT \
        id,\
        UPPER(nom) as nom,\
        prenom,\
        grade\
     FROM bayeur",callback)
}

//getBy
exports.getBayeurById=(id,callback)=>{
    let sql="SELECT * FROM bayeur WHERE id=?"
    db.query(sql, [id],callback)
}
//post
exports.createBayeur=(newBayeur,callback)=>{
    let sql="INSERT INTO bayeur SET ?"
    db.query(sql,newBayeur,callback)
}
//put
exports.updateBayeur=(id,updateBayeur,callback)=>{
    let sql="UPDATE bayeur SET ? WHERE id=?"
    db.query(sql,[updateBayeur,id],callback)

}
//delete
exports.deleteBayeur=(id,callback)=>{
    let sql="DELETE FROM bayeur WHERE id=?"
    db.query(sql,[id],callback)
}
//get BY
exports.getBayeurById=(id,callback)=>{
    let sql="SELECT * FROM bayeur WHERE id=?"
    db.query(sql,[id],callback)
}

