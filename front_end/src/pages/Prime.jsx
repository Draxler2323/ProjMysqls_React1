import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams,Link} from 'react-router-dom'
import Salprime from './Salprime'

function Prime() {
    const navigate = useNavigate()
const {salid} =useParams()
    const [values, setValues] = useState({
        nom: '',
        prenom: '',
        titre: '',
        montant: '',
        sal_id:salid
    })
useEffect(()=>{
 
    axios.get("http://localhost:7000/salarie/"+salid)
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
  .catch(err=>console.log(err))
},[])
const handelChange = (e) => {
    setValues({
        ...values,
        [e.target.name]: e.target.value
    })

}
const handelSubmit = (e) => {
    e.preventDefault()
    try {
        axios.post("http://localhost:7000/prime/add", values)
            .then(res => {
                alert(res.data.msg)
                navigate("/salprime")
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
                
                <h3>Prime du salarie</h3>
                <form onSubmit={handelSubmit}>
                    <div className="form-group">
                        <label htmlFor="nom">
                            Nom du salarie:<strong>
                             {values.nom}  {values.prenom}

                            </strong></label>

                            <input
                            type="hidden"
                            name="sal_id"
                            className="form-control"
                            value={salid}
                            onChange={handelChange}
                             
                        />
                           
                         
                    </div> 
                    <div className="form-group">
                        <label htmlFor="titre">Description</label>
                        <br />
                        <input
                            type="text"
                            name="titre"
                            className="form-control"
                            value={values.titre}
                            onChange={handelChange}
                             
                        />

                    </div>
                    <br />
                    <div className="form-group">
                        <label htmlFor="montant">Montant</label>
                        <br />
                        <input
                            type="text"
                            name="montant"
                            className="form-control"
                            value={values.montant}
                            onChange={handelChange}
                             
                        />

                    </div>
                    <br />
                    <button className="btn btn-primary btn-sm mb-3" >Save</button>
                </form>

            </div>
        </div>

    </div>
)
}

export default Prime
