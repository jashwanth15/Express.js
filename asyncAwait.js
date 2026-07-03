function connectionDatabase(){
    return new Promise(resolve =>{
        setTimeout(()=>{
            resolve("Database Connected")
        },5000);
    });
}
async function startsServer() {
    console.log("Server Starting");
    const result=await connectionDatabase();
    console.log(result);
    console.log("Server ready");
    

}
startsServer();