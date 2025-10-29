import React, { useState } from "react";
import "./ToDoItem.css";
import img from "/src/edit.png";
import axios from "axios";

const ToDoItem = ({ data,list,_id,setData ,url}) => {
  const [task, setTask] = useState(data);
  const [bool, setBool] = useState(false);

  const onChangeHandler = (event) => {
    const value = event.target.value;
    setTask(() => value);
    console.log(task);
  };

  const SaveChangedTask = async () =>{
    const response = await axios.put(`${url}/task/editTask`,{id:_id,task})
    const newData = list.map((element) => {
      if (element._id == _id) {
        return {
          ...element,
          task,
        };
      } else {
        return element;
      }
    });
    setData(newData);
  }
  
  const TaskFinished =async ()=>{
    const response = await axios.put(`${url}/task/update`,{id:_id,status:'finished'})
    const newData = list.map((element)=>{
      if(element._id == _id){
        return ({
          ...element,
          status:'finished'
        })
      }
      else{
        return element;
      }
    })
    setData(newData);
  }

  return (
    <div className="item-container">
      <div className="task-content">
        {!bool ? (
          <>
            <p className="task">{task}</p>
            <img
              src={img}
              className="edit-icon"
              onClick={() => {
                setBool(() => true);
              }}
            />
          </>
        ) : (
          <>
            <input
              type="text"
              value={task}
              onChange={onChangeHandler}
              className="edit-inp"
            />
            <button
              onClick={() => {
                SaveChangedTask();
                setBool(() => false);
              }}
              className="btn"
            >
              Save
            </button>
          </>
        )}

      </div>
      {!bool?<button onClick={TaskFinished} className="tick">✓</button>:<></>}
    </div>
  );
};

export default ToDoItem;
