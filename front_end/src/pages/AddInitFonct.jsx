import axios from 'axios'
import React, { useState ,useEffect} from 'react'
import { useNavigate } from 'react-router-dom'

function AddInitFonct() {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        ifnom: '' 
    })
    let [rowData, setRowData]=useState([])
    const handelChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })

    }

    const handelSubmit = (e) => {
        e.preventDefault()
        try {
            axios.post("http://localhost:7000/initfonct/AddInitFonct", formData)
                .then(res => {
                    alert(res.data.msg)
                    navigate("/initfonct")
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
                            <label htmlFor="ifnom">Nom Fonction</label>

                            <input
                                type="text"
                                name="nom"
                                className="form-control"
                                value={formData.nom}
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

export default AddInitFonct
