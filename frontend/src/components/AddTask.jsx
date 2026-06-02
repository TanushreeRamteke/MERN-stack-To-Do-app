import { useState } from 'react'
import '../style/addtask.css'
import { useNavigate } from 'react-router-dom'
export default function AddTask(){
    const [taskData,setTaskData] = useState()
    const navigate = useNavigate();
    
    const handleAddTask= async()=>{
        console.log(taskData)

        let result = await fetch('http://localhost:3200/add-task',{
            method:'Post',
            body:JSON.stringify(taskData),
            headers:{
                'Content-Type':'Application/Json'
            }
            
        })
        result= await result.json()
        if(result){
            navigate('/')
            console.log("data stored")
        }

    }
    return(
        <div className="container">
            <h1> add new task added</h1>
            
                <label htmlFor="">Title</label>
                <input  onChange={(event)=>setTaskData({...taskData,title:event.target.value})} type="text" name="title" placeholder="Enter task title" />
                <label htmlFor="">Description</label>
                <textarea onChange={(event) => setTaskData({ ...taskData,description:event.target.value })}  rows={4} name="description" id="" placeholder="Enter task Description"></textarea>
                <button onClick={handleAddTask}>Add new Task</button>
            
        </div>
    )
}

