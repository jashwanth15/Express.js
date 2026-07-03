const express=require("express")
const app= express()
app.get("/student",(req,res)=>{
    const student={
        id:101,
        name:"Jashwanth",
        course:"Mern"
    }
    res.json(student);
})
app.listen(5000,()=>{
    console.log("Server running port 5000");
})