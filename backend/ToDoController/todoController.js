import { set } from "mongoose";
import { todoModel } from "../models/todoModel.js"

const addTask = async (req,res)=>{
   const {task} = req.body;
   try{
      const data = await todoModel.create({
         task,
      })
      return res.json({success:true,message:'Task us added sucessfully',id:data._id});
   }
   catch(error){
      return res.json({success:true,message:error});
   }
}

const RemoveTask =async (req,res)=>{
   try {
      const id = req.params.id;
      const found = await todoModel.findOneAndDelete({_id:id});
      return res.json({success:true,message:'Sucessfully deleted'})
   } catch (error) {
      return res.json({success:false,message:error});
   }
}

const ChangeTaskStatus = async (req,res)=>{
   try {
      const {id,status} = req.body;
      const found = await todoModel.findOneAndUpdate({_id:id},{status:status});
      return res.json({success:true,message:'Sucessfully Updated Status'})
   } catch (error) {
      return res.json({success:false,message:error});
   }
}

const UpdateTask = async (req,res)=>{
   try {
      const {id,task} = req.body;
      const found = await todoModel.findOneAndUpdate({_id:id},{task:task});
      return res.json({success:true,message:'Task Updated Succesffuly'});
   } catch (error) {
      return res.json({success:false,message:error})
   }
}

const getList = async (req,res)=>{
   try{
      const data = await todoModel.find({});
      res.json({success:true,message:'Got the entire list',list:data});
   }
   catch(error){
      res.json({success:false,message:error});
   }
}

export {addTask,RemoveTask,ChangeTaskStatus,UpdateTask,getList}