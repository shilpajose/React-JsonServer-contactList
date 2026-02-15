import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function Read() {

    const { id } = useParams()
    const [data, setData] = useState([])
    useEffect(() => {
        axios.get(`http://localhost:3000/contact/${id}`)
            .then(res => setData(res.data))
            .catch(err => console.log(err))
    }, [])
    console.log(data);
    return (
        <>
            <div className='d-flex justify-content-center align-items-center '>
                <div className='w-50 border shadow p-5 mt-5'>
                    <h1>{data.name}</h1>
                    <p>{data.age}</p>
                    <p>{data.gender}</p>
                    <p>{data.state}</p>
                    <div className='d-flex justify-content-center'>
                    <Link to={`/update/${id}`} className='btn btn-primary'>Update</Link>
                    <Link to={'/'} className='btn btn-secondary ms-2'>Cancel</Link>
                    </div>
                </div>
            </div>

        </>)
}

export default Read