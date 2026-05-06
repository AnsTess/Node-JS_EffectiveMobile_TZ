import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
    const navigate = useNavigate()

    const handleBtn = (e) => {
        e.preventDefault()

        const btnId = e.target.id

        switch(btnId){
            case 'log': navigate('/log')
            break
            case 'reg': navigate('/reg')
            break
            case 'ul': navigate('/users')
            break
            case 'ubi': navigate('/userById')
            break
            case 'ub': navigate('/blockUser')
            break
        }
    }

    return (
        <div>
            <button onClick={handleBtn} id='log'>Login</button>
            <button onClick={handleBtn} id='reg'>Register</button>
            <button onClick={handleBtn} id='ul'>Users list</button>
            <button onClick={handleBtn} id='ubi'>Users by id</button>
            <button onClick={handleBtn} id='ub'>User block</button>
        </div>
    )
}

export default Navbar