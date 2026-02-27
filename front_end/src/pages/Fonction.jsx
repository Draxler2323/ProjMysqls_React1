import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'

function Fonction() {
    const [rowData, setRowData]=useState([])
    const navigate = useNavigate()
    const { id } = useParams()
    const [values, setValues] = useState({
        nom: '',
        prenom: '',
        salbase: '',
        f_nom: '',
        sal_id: id
    })
    
useEffect(()=>{
    axios.get("http://localhost:7000/initFonct")
    .then(response=>{
        setRowData(response.data.row)
    console.log(response.data.row)

    })
 },[])
    useEffect(() => {

        axios.get("http://localhost:7000/salarie/" + id)
            .then(res => {
                setValues(
                    {
                        ...values,

                        id: res.data[0].id,
                        nom: res.data[0].nom,
                        prenom: res.data[0].prenom,
                        salbase: res.data[0].salbase

                    }
                )
                console.log(res.data)

            })
            .catch(err => console.log(err))
    }, [])
    const handelChange = (e) => {
        setValues({
            ...values,
            [e.target.name]: e.target.value
        })
    
    }  
const handelSubmit = (e) => {
    e.preventDefault()
    try {
        axios.post("http://localhost:7000/fonction/add", values)
            .then(res => {
                alert(res.data.msg)
                navigate("/salfonction")
            })
            .catch(err => console.log(err))
    } catch (error) {
        console.log(error)
    }
}
return (
    <div className="container">
         
        <div className="row justify-content-center">

            <div className="col-md-5 card shadow">
                
                <h3>Fonction du salarie</h3>
                <form onSubmit={handelSubmit}>
                    <div className="form-group">
                        <label htmlFor="nom">
                            Nom du salarie:<strong>
                             {values.nom.toLocaleUpperCase()}  {values.prenom.toUpperCase()}

                            </strong></label>

                            <input
                            type="hidden"
                            name="sal_id"
                            className="form-control"
                            value={id}
                            onChange={handelChange}
                             
                        />
                           
                         
                    </div> 
                    <div className="form-group">
                        <label htmlFor="salbase">Salaire de base</label>
                        <br />
                        <input
                            type="text"
                            name="salbase"
                            className="form-control"
                            value={values.salbase}
                            readOnly
                            onChange={handelChange}
                             
                        />

                    </div>
                    <br />
                    <div className="form-group">
                        <label htmlFor="f_nom">Nom fonction</label>
                        <br />
                        <select 
                        name="f_nom" 
                        className="form-control"
                        // value={values.f_nom}
                        onChange={handelChange}
                        
                        >
                            {
                                rowData.map(item=>(
                                    <option value={item.ifnom} >{item.ifnom}</option>

                                ))
                            }

                        </select>
                        {/* <input
                            type="text"
                            name="f_nom"
                            className="form-control"
                            value={values.f_nom}
                            onChange={handelChange}
                             
                        /> */}

                    </div>
                    <br />
                    <button className="btn btn-primary btn-sm mb-3" >Save</button>
                </form>

            </div>
        </div>

    </div>
)
}

export default Fonction
