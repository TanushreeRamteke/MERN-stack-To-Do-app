import express from "express"
import { connection } from "./dbconfig.js"
import { collectionName } from "./dbconfig.js"
import cors from 'cors';
import { ObjectId } from "mongodb";
import jwt from "jsonwebtoken"

const app = express()

app.use(express.json())
app.use(cors());


app.post("/add-task", async (req, resp) => {
    const db = await connection()
    const collection = await db.collection(collectionName)
    const result = await collection.insertOne(req.body)
    if (result) {
        resp.send({ message: 'new task added', success: true, result })
    } else {
        resp.send({ message: 'task not added', success: false })
    }
})


app.get("/tasks",async (req, resp) => {
    const db = await connection()
    const collection = await db.collection(collectionName)
    const result = await collection.find().toArray()
    if (result) {
        resp.send({ message: 'new task fetched', success: true, result })
    } else {
        resp.send({ message: 'task not fetched', success: false })
    }
})


function verifyJWTToken (req,resp,next){
    const token = req.cookies['token']
    jwt.verify(token, "Goggle",(error,decoded)=>{
        if(error){
            return resp.end({
                msg:"invalid token",
                success:false
            })
        }
        next()
    })
}


app.delete("/delete/:id", async (req, resp) => {
    const db = await connection()
    const id = req.params.id
    const collection = await db.collection(collectionName)
    const result = await collection.deleteOne({ _id: new ObjectId(id) })
    if (result) {
        resp.send({ message: 'task deleted ', success: true, result })
    } else {
        resp.send({ message: 'task not deleted ', success: false })
    }
})




app.get("/", (req, resp) => {
    resp.send({
        message: "basic API done",
        success: true
    })
})


app.get("/task/:id", async (req, resp) => {
    const db = await connection()
    const collection = await db.collection(collectionName)
    const id = req.params.id
    const result = await collection.findOne({ _id: new ObjectId(id) })
    if (result) {
        resp.send({ message: ' task fetched', success: true, result })
    } else {
        resp.send({ message: 'task not fetched', success: false })
    }
})

app.put("/update-task", async (req, resp) => {
    const db = await connection()
    const collection = await db.collection(collectionName)
    const { _id, ...fields } = req.body;
    const update = { $set: fields }
    console.log(fields)

    const result = await collection.updateOne({ _id: new ObjectId(_id) }, update)
    if (result) {
        resp.send({ message: 'task data updated', success: true, result })
    } else {
        resp.send({ message: 'try after sometime', success: true, result })
    }
})


app.delete("/delete-multiple", async (req, resp) => {
    const db = await connection()
    const ids = req.body;
    const deleteTaskIds = ids.map((item) => new ObjectId(item))
    console.log(ids)
    const collection = await db.collection(collectionName)
    const result = await collection.deleteMany({ _id: { $in: deleteTaskIds } })
    if (result) {
        resp.send({ message: 'task deleted ', success: result, })
    } else {
        resp.send({ message: 'task not deleted ', success: false })
    }
})


app.post('/signup', async(req,resp)=>{
    const userData = req.body;
    if(userData.email && userData.password){
        const db = await connection()
        const collection = await db.collection('users')
        const result = await collection.insertOne(userData)
    if(result){
        jwt.sign(userData, "goggle", { expiresIn: "5days" }, (error, token) => {
            
            
            resp.send({
                success:true,
                msg:"singup done",
                token
                })
        })
    }else{
        resp.send({
            success: false,
            msg: "singup is not  done",
            token
        })
    }
}
    // resp.send("procees is sucessful")
})



app.post('/login', async (req, resp) => {
    const userData = req.body;
    if (userData.email && userData.password) {
        const db = await connection()
        const collection = await db.collection('users')
        const result = await collection.findOne({email:userData.email,password:userData.password})
        if (result) {
            jwt.sign(userData, "goggle", { expiresIn: "5days" }, (error, token) => {

               
                resp.send({
                    success: true,
                    msg: "login done",
                    token
                })
            })
        } else{
            resp.send({
                success: false,
                msg: "user not found",
                
            })
        }
    }else {
            resp.send({
                success: false,
                msg: "login is not  done",
                token
            })
        }
    }
    // resp.send("procees is sucessful")
)





app.listen(3200)
