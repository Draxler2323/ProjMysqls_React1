import axios from 'axios'
import React, { useEffect, useState } from 'react' 
import TableSalarieprime from '../components/tables/TableSalarieprime'
function Salprime() {
    let [rowData, setRowData]=useState([])
    useEffect(()=>{
       axios.get("http://localhost:7000/prime/sal/prime")
       .then(response=>{
           setRowData(response.data.row)
       console.log(response.data.row)
   
       })
    },[])
       return (
           <div>
               <TableSalarieprime data={rowData}/>
           </div>
       )
   }
   

export default Salprime
