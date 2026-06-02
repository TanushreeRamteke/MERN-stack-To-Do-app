import { useEffect, useState } from 'react'
import '../style/addtask.css'
import { Link, useNavigate } from 'react-router-dom'

export default function Login() {
     const [userData,setUserData] = useState()
     const navigate = useNavigate()

     useEffect(()=>{
        if(localStorage.getItem("login")){
            navigate("/")
        }
     })

    const handleLogin = async () => {
        console.log(userData)
        let result = await fetch('http://localhost:3200/login', {
            method: 'Post',
            body: JSON.stringify(userData),
            headers: {
                'Content-Type': 'Application/Json'
            }
        })
        result = await result.json()
        if (result.success) {
            
            document.cookie = "token=" + result.token
            localStorage.setItem('login',userData.email)
            navigate("/")
        }else{
            alert("Try after sometime")
        }
    }


    return (
        <div className="container">
            <h1>Login </h1>

            
            <label htmlFor="">Email</label>
            <input type="text" 
            onChange={(event) => setUserData({ ...userData,email: event.target.value })} 
            name="email" placeholder="Enter user email" />

            <label htmlFor="">Password</label>
            <input type="text" 
            onChange={(event) => setUserData({ ...userData,password: event.target.value })} 
            name="password" placeholder="Enter password" />

            <button onClick={handleLogin} >Login</button>
            <Link to="/signUp" className='link'>Sign up</Link>

        </div>
    )
}

