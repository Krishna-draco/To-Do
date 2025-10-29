import express from 'express'
import todoRouter from './ToDoRoutes/todoRouter.js'
const app = express()
import cors from 'cors'
const PORT = 4000

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors({
   origin:'http://localhost:5173'
}))

app.use('/task',todoRouter);

app.get('/',(req,res)=>{
   res.send('hello')
})

app.listen(PORT, () => {
console.log(`Server running on http://localhost:${PORT}`)})