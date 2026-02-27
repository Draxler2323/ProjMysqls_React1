const db=require('../config/Database')
exports.getInitFonction=function(callback){
    // db.query("SELECT * FROM InitFonction",callback)
    db.query("SELECT \
        id,\
        UPPER(ifnom) as ifnom \
     FROM initfonction",callback)
}
//get 

//getBy
exports.getInitFonctionById=(id,callback)=>{
    let sql="SELECT * FROM Initfonction WHERE id=?"
    db.query(sql, [id],callback)
}
//post
exports.createInitFonction=(newInitFonction,callback)=>{
    let sql="INSERT INTO Initfonction SET ?"
    db.query(sql,newInitFonction,callback)
}
//put
exports.updateInitFonction=(id,updateInitFonction,callback)=>{
    let sql="UPDATE Initfonction SET ? WHERE id=?"
    db.query(sql,[updateInitFonction,id],callback)

}
//delete
exports.deleteInitFonction=(id,callback)=>{
    let sql="DELETE FROM Initfonction WHERE id=?"
    db.query(sql,[id],callback)
}
//get BY
exports.getInitFonctionById=(id,callback)=>{
    let sql="SELECT * FROM Initfonction WHERE id=?"
    db.query(sql,[id],callback)
}

