const exp = require('express')
const cors=require('cors')
const Items=require('./Schema/items')
const mongoose= require ('mongoose')
const app=exp()

mongoose.connect('mongodb://localhost/Items')
.then(()=>console.log('DB Connected'))
.catch((error)=>
    console.log(`error : ${error}`)
)

app.use(cors())
app.get('/api/items',async(req,res)=>{
    try{
        const items=await Items.find({})
        console.log(items)
        res.status(200).json(items);
    }catch(error){
        res.status(400).json({ message: "Error fetching items", error: error})
    }
})
app.use(exp.json())
app.post('/api/items',async(req,res)=>{
    try{
        const newItem=await Items.create(req.body)
        res.status(200).json({newItem})
    }catch(error){
        res.status(400).json({ message: "Failed to create item", error: error})
    }
    console.log(req.body)
}
)
app.delete('/api/items/:id',async(req,res)=>{
    try{
        const id=req.params.id
        const deleteitem=await Items.findByIdAndDelete(id)
        if(!deleteitem){
            return res.status(404).json({ message: "content not found" });
        }
        return res.status(200).json({message:'content deteled'})
    }catch (error) {
        res.status(500).json({ message: "Server error", error: error });
    }  
})
app.patch('/api/items/:id',async(req,res)=>{
    try{
        const id=req.params.id
        const updateitem= await Items.findByIdAndUpdate(id,{$set:req.body},{new : true})
        res.json(updateitem)
    }catch(error){
        res.status(500).json({ message: "Server error", error: error });
    }  
})
app.listen(3000,()=>{
    console.log('server is  running')
})