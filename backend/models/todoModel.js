import mongoose from 'mongoose'

mongoose.connect('mongodb://127.0.0.1:27017/Todo')

const todoSchema = mongoose.Schema({
   task:{
      type:String,
      required:true
   },
   status:{
      type:String,
      default:'pending'
   }
})

const todoModel = mongoose.model('todo',todoSchema);

export {todoModel};