import axios from 'axios'
import React, { useEffect, useState } from 'react' 
import TableInitFonct from '../components/tables/TableInitFonct'
  
function InitFonct() {
    const [rowData, setRowData]=useState([])
 useEffect(()=>{
    axios.get("http://localhost:7000/initFonct")
    .then(response=>{
        setRowData(response.data.row)
    console.log(response.data.row)

    })
 },[])
    return (
        <div>
         
           
            <TableInitFonct data={rowData}/> 
        </div>
    )
}

export default InitFonct
