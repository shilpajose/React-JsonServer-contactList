import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Create() {
    const navigate = useNavigate()
    const [inputs, setInputs] = useState({
        'name': '',
        "age": '',
        "gender": '',
        "state": ''
    })
    const handleChange = (e) => {
        const { name, value } = e.target
        setInputs((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await axios.post('http://localhost:3000/contact', inputs)
                .then(res => setInputs(res.data))
            setInputs({
                'name': '',
                "age": '',
                "gender": '',
                "state": ''
            })
            navigate('/')
        } catch (err) {
            console.log(err);
        }
    }
    console.log(inputs);

    return (
        <>
            <div className='w-50 d-flex justify-content-center align-items-center mt-5'>
                <form onSubmit={handleSubmit} className='border p-5 rounded shadow'>
                    <h2>
                        Create New Contact
                    </h2>
                    <div className='mb-2'>
                        <label htmlFor="name">Name</label>
                        <input required type="text" name='name' value={inputs.name} placeholder='Enter your name' className='form-control' onChange={handleChange} />
                    </div>
                    <div className='mb-2'>
                        <label htmlFor="age">Age</label>
                        <input required type="text" name='age' value={inputs.age} placeholder='Enter your age' className='form-control'
                            onChange={handleChange} />
                    </div>
                    <div className='mb-2'>
                        <p>Gender</p>
                        <label htmlFor="Male">Male</label>
                        <input required type="radio" name='gender' value="male" checked={inputs.gender === 'male'} onChange={handleChange} />
                        <label htmlFor="Female">Female</label>
                        <input required type="radio" name='gender' value='female' checked={inputs.gender === 'female'} onChange={handleChange} />
                    </div>
                    <div className='mb-3'>
                        <select required name="state" id="state" className='form-control' onChange={handleChange}>
                            <option>--Select--</option>
                            <option value="kerala">Kerala</option>
                            <option value="tamilnadu">TamilNadu</option>
                            <option value="karnataka">Karnataka</option>
                        </select>
                    </div>
                    <div className='d-flex justify-content-center mt-3'>
                        <button className='btn btn-success' type='submit'>Submit</button>
                        <Link className='btn btn-secondary ms-2' to={'/'}>Cancel</Link>
                    </div>
                </form>
            </div>

        </>)
}

export default Create