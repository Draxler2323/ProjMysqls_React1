import axios from 'axios'
import React, { useEffect, useState } from 'react' 
import TableSalarie from '../components/tables/TableSalarie'
  
function Salarie() {
 let [rowData, setRowData]=useState([])
 const [query, setQuery]=useState('')
 useEffect(()=>{
    axios.get("http://localhost:7000/salarie")
    .then(response=>{
        setRowData(response.data.row)
    console.log(response.data.row)

    })
 },[])
 const searchsalarie=rowData.filter(datasalarie=>
    datasalarie.nom.toLowerCase().includes(query.toLocaleLowerCase())||
    datasalarie.prenom.toLowerCase().includes(query.toLocaleLowerCase())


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
            <TableSalarie data={searchsalarie}/> 
        </div>
    </div>
    
    )
}

export default Salarie
