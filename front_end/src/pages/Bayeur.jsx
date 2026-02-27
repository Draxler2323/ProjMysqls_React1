import React,  { useEffect, useState } from 'react'
// import {Link} from 'react-router-dom'
import axios from 'axios'
import TableBayeur from '../components/tables/TableBayeur';
// import '../assets/styles.css' 
 
function Bayeur() {
    let [rowData, setRowData]=useState([])
    const [query,setQuery]=useState('')
    useEffect(()=>{
    axios.get("http://localhost:7000/bayeur")
    .then(res=>{
        setRowData(res.data.row) 
        console.log(res.data.row)
    })
    .catch(err=> console.error(err))

    },[]);

    const searchbayeur=rowData.filter(databayeur=>
        databayeur.nom.toLowerCase().includes(query.toLocaleLowerCase())||
        databayeur.prenom.toLowerCase().includes(query.toLocaleLowerCase())


    )
    return (
    <div className="container">
        <div className="row justify-content-center">
           <div className="col-md-6">
           <input 
                type="text" 
                className="form-control mb-3"
                placeholder="Chercher...."
                value={query}
                onChange={(e)=>setQuery(e.target.value)}
            />
           </div>
            <TableBayeur data={searchbayeur}/> 
        </div>
    </div>
    
    )
}

export default Bayeur
