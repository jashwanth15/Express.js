//promise for future tasks and results
//states(Pending and resolved ,rejected)

const connectionDatabase=
new Promise((resolve,project)=>{
    let connected=true;
    if(connected){
        resolve("MongoDB Connected");
    }else{
        reject("Connection Failed")
    }
});
connectionDatabase.then(result=>{
    console.log(result);
}).catch(error=>{
    colsole.log(error);
})