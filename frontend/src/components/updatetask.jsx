import { useEffect, useState } from 'react'
import '../style/addtask.css'
import { useNavigate, useParams } from 'react-router-dom'
export default function UpdateTask() {
    
    const [taskData, setTaskData] = useState(
       {
            title: "",
            description: ""
       }
    )
    const navigate = useNavigate();
    const id = useParams()

    useEffect(() => {
        getTask(id)
    }, [])

    const getTask = async (id) => {
        let response = await fetch(`http://localhost:3200/task/${id.id}`);
        let data = await response.json();

        if (data.result) {
            setTaskData(data.result); // ✅ correct
        }
    };

   const UpdateTask = async ()=>{
    console.log("function called",taskData)

       let task =  await fetch("http://localhost:3200/update-task",{
        method:'put',
        body:JSON.stringify(taskData),
        headers:{
            'Content-Type': 'Application/Json'
        }

       })
       task = await task.json()
       if(task){
        navigate("/")
        console.log("hi")
       }
   }

    return (
        <div className="container">
            <h1>update Task</h1>

            <label htmlFor="">Title</label>
            <input onChange={(event) => setTaskData({ ...taskData, title: event.target.value })} type="text" name="title" value={taskData.title} placeholder="Enter task title" />
            <label htmlFor="">Description</label>
            <textarea onChange={(event) => setTaskData({ ...taskData, description: event.target.value })} rows={4} name="description" value={taskData.description} id="" placeholder="Enter task Description"></textarea>
            <button onClick={UpdateTask}>UpdateTask</button>

        </div>
    )
}

