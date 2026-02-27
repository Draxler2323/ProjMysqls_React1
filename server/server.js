const express=require('express')
const mysql=require('mysql')
const cors=require('cors')
const bodyParser=require('body-parser')
const app= express()
const port = process.env.PORT || 7000
const db=require('./config/Database')
const routeBayeur=require('./routes/RouteBayeur')
const routeSalarie=require('./routes/RouteSalarie')
const routePrime=require('./routes/RoutePrime')
const routeFonction=require('./routes/RouteFonction')
const routeInitFonction=require('./routes/RouteInitFonction')
app.use(cors())
app.use(bodyParser.json())
app.use('/bayeur',routeBayeur)
app.use('/salarie',routeSalarie)
app.use('/prime',routePrime)
app.use('/fonction',routeFonction)
app.use('/initFonct',routeInitFonction)

// var db = mysql.createConnection({
//     host     : 'localhost',
//     user     : 'root',
//     password : '',
//     database : 'usine'
//   });
   
// db.connect(err=>{
//     if (err) {
//         console.error("Database connection failed:" + err.stack);
//         return;
//     }
//     console.log("Connected to Mysql database.");
// })

//CRUD
//Read
//definir route bayeur
// app.get('/bayeur' , (req , res)=>{

//     db.query("SELECT * FROM bayeur",(err,data)=>{
//             if (err) return res.json(err);
//             return res.json(data);
//     })

// })

// app.get('/bayeur/:id' , (req , res)=>{
//     const id=req.params.id
//     db.query("SELECT * FROM bayeur where id=?",[id],(err,data)=>{
//             if (err) return res.json(err);
//             return res.json(data);
//     })

// })

// app.delete('/bayeur/:id' , (req , res)=>{
//     const id=req.params.id
//     db.query("DELETE  FROM bayeur where id=?",[id],(err,data)=>{
//         if (err) {
//             console.error(error);
//             res.status(500).send('Error delete bayeur');    
//         }else{
//             res.status(200).json({'msg':'lasser deleted successfully'})
//         }
//     })

// })
// app.post('/bayeur' , (req , res)=>{
//     const {nom, prenom, grade}=req.body;
//     db.query('INSERT INTO bayeur (nom, prenom, grade)VALUES(?,?,?)',
//     [nom, prenom, grade], (err,data) => {
//         if (err) {
//             console.error(error);
//             res.status(500).send('Error creating bayeur');    
//         }else{
//             res.status(200).json({'msg':'lasser created successfully'})
//         }
//     });


// });

// app.put('/bayeur/:id' , (req , res)=>{
//     const id = req.params.id;
//     const {nom, prenom, grade}=req.body;
//     db.query('UPDATE bayeur SET nom=?, prenom=?, grade=? WHERE id=?',
//     [nom, prenom, grade, id], (err,data) => {
//         if (err) {
//             console.error(error);
//             res.status(500).send('Error creating bayeur');    
//         }else{
//             res.status(200).json({'msg':'lasser xx updated successfully'})
//         }
//     });


// });














app.get('/' , (req , res)=>{

   res.send('hello from simple server azedPro :)')

})

app.listen(port,()=>{
    console.log(`Server is up and running on port :http://localhost:${port}`)
})