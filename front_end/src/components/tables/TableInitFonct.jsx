import React from 'react'
import {Link} from 'react-router-dom'
function TableInitFonct({data}) {
    return (
        <div className="container">
            <Link className="btn btn-primary btn-sm" to="/addinitfonct">Add</Link>
            <h2 className="text-center">Fonction des Agents</h2>
             <table className="table table-bordered">
                <thead>
                 <tr>
                    <th>Id</th>
                    <th>Nom Fonction</th>
                    <th>Action</th>
                 </tr>
                </thead>
                <tbody>
                {
                data.map(item=>(
                    <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.ifnom}</td>
                    <td>
                        <Link 
                        className="btn btn-success btn-sm"
                        to={`/Edite/${item.id}`}
                        >Edite</Link> 
                        
                    </td>
                    </tr>
                ))
                }
                </tbody>     
            </table>
        </div>
    )
}

export default TableInitFonct
