import { Fragment, useEffect, useState } from "react"
import { Link } from "react-router-dom";
import '../style/list.css'

export default function List (){
    const [TaskData,setTaskData] = useState();
    const [selectedTask,setSelectedTask] = useState([])

    useEffect(()=>{
      getListData();

    },[])

    const getListData =  async ()=>{
        let List =  await fetch("http://localhost:3200/tasks");
        List =  await List.json()
        if(List.success){
            setTaskData(List.result)
        }

        
    }

    const deletetask= async (id)=>{
        let item = await fetch("http://localhost:3200/delete/" +id,{method:'delete'})
        item = await item.json()
        if(item.success){
            getListData()
        }
    }

const selectAll =(event)=>{

if(event.target.checked){
    let items = TaskData.map((item)=>item._id)
    setSelectedTask(items)
}else{
    setSelectedTask([])
}
}


const selectSingleItem =(id)=>{
console.log(id)
if(selectedTask.includes(id)){
    let items = selectedTask.filter((item)=>item!=id)
    setSelectedTask([items])
}else{
    setSelectedTask([id,...selectedTask])
}
}

const deleteMultiple= async()=>{
    console.log(selectedTask)
    let item = await fetch("http://localhost:3200/delete-multiple/" ,
         { method: 'delete' ,
            body:JSON.stringify(selectedTask),
            headers:{
                'Content-Type': 'Application/json'
            }
         })
    item = await item.json()
    if (item.success) {
        getListData()
    }
}


console.log(selectedTask)
    return(
        <div>
        <h1> Todo List</h1>
        <button className="delete-item delete-multiple"  onClick={deleteMultiple}>Delete</button>
        <ul className="tasklist">
                <li className="listheader"><input type="checkbox" onChange={selectAll} /></li>
            <li className="listheader">Sr.no</li>
                <li className="listheader">Title</li>
                <li className="listheader">Description</li>
                <li className="listheader">Action</li>

            {
               TaskData  && TaskData.map((item,index)=>(
                    <Fragment key={item._id}>
                       <li className="list-item"><input type="checkbox" onChange={()=>selectSingleItem(item._id)}  checked={selectedTask.includes(item._id)} /></li>
                        <li className="list-item">{index + 1}</li>
                       <li className="list-item">{item.title}</li>
                       <li className="list-item">{item.description}</li>
                       <li className="list-item">
                        <button onClick={()=>deletetask(item._id)}  className="delete-item">Delete</button>
                           <Link to={"update/"+item._id} className="delete-item , update-item">Update</Link>
                        </li>

                   </Fragment>
               ))
            }
        </ul>
        </div>
    )
}

