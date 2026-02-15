import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Home() {
    const [data, setData] = useState([])

    useEffect(() => {
        axios.get('http://localhost:3000/contact')
            .then(res => setData(res.data))
            .catch(err => console.log(err))
    }, [])   // empty dependency array = run only once

    const handleDelete = (id) => {
        const confirm = window.confirm('Do you want to delete this contact?')
        if (confirm) {
            axios.delete(`http://localhost:3000/contact/${id}`)
                .then(res=>{
                    location.reload()
                })
                .catch(err=>console.log(err)
                )
        }

    }
    return (
        <>
            <div className='d-flex flex-column justify-content-center align-items-center mt-5'>
                <h1 className='text-center'>Contact List</h1>
                <div className='w-75 border rounded shadow p-5'>
                    <div className='d-flex justify-content-end m-5'>
                        <Link to={'/create'} className='btn btn-success'>Add New</Link>
                    </div>
                    <table className='table table-striped'>
                        <thead>
                            <tr>
                                <th>No</th>
                                <th>Name</th>
                                <th>Gender</th>
                                <th>Age</th>
                                <th>State</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {data.map((item, index) => (
                                <tr key={item.id}>
                                    <td>{index + 1}</td>
                                    <td>{item.name}</td>
                                    <td>{item.gender}</td>
                                    <td>{item.age}</td>
                                    <td>{item.state}</td>
                                    <td>
                                        <div className='d-flex justify-content-between'>
                                            <Link className='btn btn-primary' to={`/read/${item.id}`}>Read</Link>
                                            <Link className='btn btn-info' to={`/update/${item.id}`}>Edit</Link>
                                            <button onClick={e => handleDelete(item.id)} className='btn btn-danger'>Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>
            </div>
        </>
    )
}

export default Home
