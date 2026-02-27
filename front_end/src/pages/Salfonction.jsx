import axios from 'axios'
import React, { useEffect, useState } from 'react' 
import TableSalariefonction from '../components/tables/TableSalariefonction'
 
function Salfonction() {
    let [rowData, setRowData]=useState([])
    useEffect(()=>{
       axios.get("http://localhost:7000/fonction")
       .then(response=>{
           setRowData(response.data.row)
       console.log(response.data.row)
   
       })
    },[])
       return (
           <div>
               <TableSalariefonction data={rowData}/>
           </div>
       )
   }
   

export default Salfonction
