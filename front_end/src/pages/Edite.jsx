import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function Edite() {
    const navigate = useNavigate()
    const [values, setValues] = useState({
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
                
                nom: res.data[0].nom,
                prenom: res.data[0].prenom,
                grade: res.data[0].grade
            }
                ) 
            console.log(res.data)
        })
        .catch(err=> console.error(err))
    
        },[]);
    const handelChange = (e) => {
        setValues({
            ...values,
            [e.target.name]: e.target.value
        })

    }
    const handelSubmit = (e) => {
        e.preventDefault()
        try {
            axios.put(`http://localhost:7000/bayeur/edit/${id}`, values)
                .then(res => {
                    alert(res.data.msg)
                    navigate("/bayeur")
                })
                .catch(err => console.log(err))
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className="container">
            <div className="row justify-content-center">

                <div className="col-md-6">
                    <h3>Modifier Maintenant</h3>
                    <form onSubmit={handelSubmit}>
                        <div className="form-group">
                            <label htmlFor="nom">Nom</label>

                            <input
                                type="text"
                                name="nom"
                                className="form-control"
                                value={values.nom}
                                onChange={handelChange}
                                 
                            />

                        </div>
                        <div className="form-group">
                            <label htmlFor="prenom">Prenom</label>
                            <input
                                type="text"
                                name="prenom"
                                className="form-control"
                                value={values.prenom}
                                onChange={handelChange}
                                 
                            />

                        </div>
                        <div className="form-group">
                            <label htmlFor="grade">Grade</label>
                            <br />
                            <input
                                type="text"
                                name="grade"
                                className="form-control"
                                value={values.grade}
                                onChange={handelChange}
                                 
                            />

                        </div>
                        <br />
                        <button className="btn btn-primary btn-sm" >Save</button>
                    </form>

                </div>
            </div>

        </div>
    )
}

export default Edite
