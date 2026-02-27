const mysql=require('mysql')
var db = mysql.createConnection({
    host     : 'localhost',
    user     : 'root',
    password : '',
    database : 'usine'
  });
   
db.connect(err=>{
    if (err) {
        console.error("Database connection failed:" + err.stack);
        return;
    }
    console.log("Connected to Mysql database.");
})

module.exports=db