import React, { useEffect, useState } from 'react'
import './ToDoContainer.css'
import ToDoItem from '../ToDo-Item/ToDoItem'
import FinishedTodo from '../Finished-Todo/FinishedTodo';
import axios from 'axios';

const ToDoContainer = ({url}) => {
  const [data,setData] = useState([]);
  const [task,setTask] = useState('');
  const [fetchToggler,setFetchToggler] = useState(false);

  useEffect(()=>{
    const func = async()=>{
      const response = await axios.get(`${url}/task/List`);
      setData(response.data.list);
    }
    func();
  },[fetchToggler,url])

  const AddTask = async ()=>{
    const response = await axios.post(`${url}/task/addTask`,{task});
    if(response.data.success){
      setFetchToggler((prev)=>!prev);
    }
    setTask("");
  }

  useEffect(()=>{
    console.log(data);
  },[data])


  const SaveTask = (event)=>{
    setTask(()=>event.target.value);
  }

  return (
    <div className="outer-container">
      <div className="to-do-container">
        <h4 className="heading">To Do List</h4>
        <div className="inp-container">
          <input
            type="text"
            placeholder="Task here..."
            className="inp"
            value={task}
            onChange={SaveTask}
          />
          <button className="btn" onClick={AddTask}>
            Add
          </button>
        </div>
        <hr className="hr" />
        <div className="to-do-item-container">
          {data.map((element) => {
            if (element.status == "pending") {
              return (
                <ToDoItem
                  key={element._id}
                  data={element.task}
                  list={data}
                  _id={element._id}
                  setData={setData}
                  url={url}
                />
              );
            } else {
              return null;
            }
          })}
        </div>
        <hr className="hr-finish" />
        <div className="finished-task-section">
          <h4 className="finished-heading">Finished Tasks</h4>
          <div className="finished-task-items">
            {data.map((element) => {
              if (element.status == "finished") {
                return (
                  <FinishedTodo
                    key={element._id}
                    data={element.task}
                    list={data}
                    _id={element._id}
                    setData={setData}
                    url={url}
                  />
                );
              }
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ToDoContainer
