const express =require("express");
const app=express()
app.get("/student/:id",(req,res)=>{
let studentId=req.params.id;
res.send("Student Id:"+studentId);
})
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
