import { useState, useEffect } from 'react'
import '../style/addtask.css'
import { Link, useNavigate, } from 'react-router-dom'

export default function Singup() {
     const [userData,setUserData] = useState()
    const navigate = useNavigate()

useEffect(()=>{
        if(localStorage.getItem("login")){
            navigate("/")
        }
     })


    const handleSignUp = async()=>{
        console.log(userData)
        let result =  await fetch('http://localhost:3200/Signup',{
            method:'Post',
            body:JSON.stringify(userData),
            headers:{
               'Content-Type':'Application/Json'
            }
        })
        result = await result.json()
        if(result.success){
            console.log(result)
            document.cookie="token="+result.token
            localStorage.setItem('login', userData.email)
            navigate("/")
        }else{
            alert("Try after sometime")
        }
    }

    return (
        <div className="container">
            <h1> Sign Up </h1>

            <label htmlFor="">Name</label>
            <input 
            onChange={(event) => setUserData({...userData,name:event.target.value })} 
            type="text" name="name" placeholder="Enter User name" />

            <label htmlFor="">Email</label>
            <input type="text" 
            onChange={(event) => setUserData({ ...userData,email: event.target.value })} 
            name="email" placeholder="Enter user email" />

            <label htmlFor="">Password</label>
            <input type="text" 
            onChange={(event) => setUserData({ ...userData,password: event.target.value })} 
            name="password" placeholder="Enter password" />

            <button onClick={handleSignUp} >Sign Up</button>
            <Link to="/login" className='link'>Login</Link>
        </div>
    )
}

