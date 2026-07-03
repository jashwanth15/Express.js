const express=require('express')
const app = express();//app is an object
app.get("/",(req,res)=>{
    res.send("Express Server Running");
});

app.listen(5000,()=>{
    console.log("Server running port 5000");
})