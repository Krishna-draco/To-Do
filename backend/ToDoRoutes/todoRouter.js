import { Router } from "express";
import {addTask,RemoveTask,ChangeTaskStatus,UpdateTask,getList} from '../ToDoController/todoController.js'

const todoRouter = Router();

todoRouter.post('/addTask',addTask);
todoRouter.put('/editTask',UpdateTask);
todoRouter.delete('/remove/:id',RemoveTask);
todoRouter.put('/update',ChangeTaskStatus);


todoRouter.get("/List",getList);

export default todoRouter;