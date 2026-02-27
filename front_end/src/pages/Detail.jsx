 
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function Detail() {
    const [values, setValues] = useState({
        id: '',
        nom: '',
        prenom: '',
        grade: ''
    })
    const {id}=useParams()
    useEffect(()=>{
        axios.get("http://localhost:7000/bayeur/"+id)
        .then(res=>{
            setValues(
                {...values,
                
                id: res.data[0].id,
                nom: res.data[0].nom,
                prenom: res.data[0].prenom,
                grade: res.data[0].grade
            }
                ) 
            console.log(res.data)
        })
        .catch(err=> console.error(err))
    
        },[]);
    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-md-5">
                <h2>Detail Bayeur</h2>
            <fieldset>
                <legend>bayeur</legend>
                <div>
                    <table>
                         <tr>
                             <th>ID</th><td>{values.id}</td>
                         </tr>
                         <tr>
                             <th>Nom</th><td>{values.nom}</td>
                         </tr>
                         <tr>
                             <th>Prenom</th><td>{values.prenom}</td>
                         </tr>
                         <tr>
                             <th>Grade</th><td>{values.grade}</td>
                         </tr>
                    </table>
                </div>
            </fieldset>
                </div>

            </div>
          
        </div>
    )
}

export default Detail
