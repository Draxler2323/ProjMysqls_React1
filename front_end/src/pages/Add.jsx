import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Add() {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        nom: '',
        prenom: '',
        grade: ''
    })
    const handelChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })

    }
    const handelSubmit = (e) => {
        e.preventDefault()
        try {
            axios.post("http://localhost:7000/bayeur/add", formData)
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
                    <h3>Ajouter Maintenant</h3>
                    <form onSubmit={handelSubmit}>
                        <div className="form-group">
                            <label htmlFor="nom">Nom</label>

                            <input
                                type="text"
                                name="nom"
                                className="form-control"
                                value={formData.nom}
                                onChange={handelChange}
                                required
                            />

                        </div>
                        <div className="form-group">
                            <label htmlFor="prenom">Prenom</label>
                            <input
                                type="text"
                                name="prenom"
                                className="form-control"
                                value={formData.prenom}
                                onChange={handelChange}
                                onChange={handelChange}
                                required

                            />

                        </div>
                        <div className="form-group">
                            <label htmlFor="grade">Grade</label>
                            <br />
                            <input
                                type="text"
                                name="grade"
                                className="form-control"
                                value={formData.grade}
                                onChange={handelChange}
                                onChange={handelChange}
                                required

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

export default Add
