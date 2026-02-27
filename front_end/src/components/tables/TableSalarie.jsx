import React from 'react'
import {Link} from 'react-router-dom'
function TableSalarie({data}) {
    return (
        <div className="container">
            <Link className="btn btn-primary btn-sm" to="/addsalarie">Add Salarie</Link>
            <h2 className="text-center">Salaire des Agents</h2>
             <table className="table table-bordered">
                <thead>
                 <tr>
                    <th>Id</th>
                    <th>Nom</th>
                    <th>Prenom</th> 
                    <th>Salbase</th>
                    <th>Action</th>
                 </tr>
                </thead>
                <tbody>
                {
                data.map(item=>(
                    <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.nom}</td>
                    <td>{item.prenom}</td> 
                    <td>{item.salbase}</td>
                    <td>
                        <Link 
                        className="btn btn-success btn-sm"
                        to={`/Edite/${item.id}`}
                        >Edite</Link> 
                        <Link 
                        className="btn btn-dark btn-sm"
                        to={`/fonction/${item.id}`}
                        >Fonction</Link>
                        <Link 
                        className="btn btn-warning btn-sm"
                        to={`/detail/${item.id}`}
                        >Detail</Link> 
                        <Link 
                        className="btn btn-info btn-sm"
                        to={`/prime/${item.id}`}
                        >Prime</Link>
                        
                    </td>
                    </tr>
                ))
                }
                </tbody>     
            </table>
        </div>
    )
}

export default TableSalarie
