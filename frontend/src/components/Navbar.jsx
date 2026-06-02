import {Link} from 'react-router-dom'
import '../style/navbar.css'
import { useState } from 'react';
function Navbar(){
    const [login,setlogin]= useState(localStorage.getItem('login'))
    return(
        <nav className='navbar'>
            <div className='logo'> To do App</div>
            <ul className='navlink'>
                {
                    login ? 
                    <>
                            <li><Link to='/'>List</Link></li>
                            <li><Link to='/add'>Add Task</Link></li>
                            <li><Link to='/'>Log out</Link></li>
                    </>:null
                }
                
            </ul>
         </nav>
    )
}

export default Navbar;
