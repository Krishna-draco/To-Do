import React from 'react'
import './FinishedTodo.css'
import NotFinished from '../../no-task.png'
import Delete from '../../delete.png'
import axios from 'axios'

const FinishedTodo = ({ data, list, _id, setData ,url}) => {
  
  const ChangeToActive =async ()=>{
    const response = await axios.put(`${url}/task/update`,{id:_id,status:'pending'})
    if(response.data.success){
      console.log(response.data.message);
    }
    const newData = list.map((element)=>{
      if(element._id == _id){
        return({...element,status:'pending'});
      }
      else{
        return element;
      }
    })
    setData(newData);
  }

  const DeleteFromList = async ()=>{
    const response = await axios.delete(`${url}/task/remove/${_id}`);
    if (response.data.success) {
      console.log(response.data.message);
    }
    const newData = list.filter((element) => element._id !== _id);
    setData(newData);
  }

  return(
    <div className='finished-task-container'>
      <p className='finished-task-data'>{data}</p>
      <div className='img-container'>
        <img onClick={ChangeToActive} src={NotFinished} className='task-unfinished-img'/>
        <img onClick={DeleteFromList} src={Delete} className='delete-img'/>
      </div>
    </div>
  )
};

export default FinishedTodo
