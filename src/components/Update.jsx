import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

function Update() {
    const navigate = useNavigate()
    const { id } = useParams()
    const [values, setValues] = useState({
        name: '',
        age: '',
        gender: '',
        state: ''
    }
    )
    useEffect(() => {
        axios.get(`http://localhost:3000/contact/${id}`)
            .then(res => setValues(res.data))
            .catch(err => console.log(err)
            )
    }, [])

    const handleChange = (e) => {
        const { name, value } = e.target
        setValues((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleUpdate = async (e) => {
        e.preventDefault()
        try {
            await axios.put(`http://localhost:3000/contact/${id}`, values)
                .then(res => setValues(res.data))
            alert('updated successfully')
            navigate('/')
        } catch (err) {
            console.log(err);
        }


    }

    return (
        <div className='w-50 d-flex justify-content-center align-items-center mt-5'>
            <form onSubmit={handleUpdate} className='border p-5 rounded shadow'>
                <h2>
                    Create New Contact
                </h2>
                <div className='mb-2'>
                    <label htmlFor="name">Name</label>
                    <input required type="text" name='name' value={values.name} placeholder='Enter your name' className='form-control' onChange={handleChange} />
                </div>
                <div className='mb-2'>
                    <label htmlFor="age">Age</label>
                    <input required type="text" name='age' value={values.age} placeholder='Enter your age' className='form-control'
                        onChange={handleChange} />
                </div>
                <div className='mb-2'>
                    <p>Gender</p>
                    <label htmlFor="Male">Male</label>
                    <input required type="radio" name='gender' value="male" onChange={handleChange} />
                    <label htmlFor="Female">Female</label>
                    <input required type="radio" name='gender' value='female' onChange={handleChange} />
                </div>
                <div className='mb-3'>
                    <select required name="state" id="state" className='form-control' onChange={handleChange}>
                        <option>--Select--</option>
                        <option value='Kerala'>Kerala</option>
                        <option value='TamilNadu'>TamilNadu</option>
                        <option value='Karnataka'>Karnataka</option>
                    </select>
                </div>
                <div className='d-flex justify-content-center mt-3'>
                    <button className='btn btn-success' type='submit'>Submit</button>
                    <Link className='btn btn-secondary ms-2' to={'/'}>Cancel</Link>
                </div>
            </form>
        </div>
    )
}

export default Update