function connectDatabase(callback){
    console.log("Connecting...")
    callback();

}
function fetchUser(){
    console.log("User Retrieved");

}
connectDatabase(fetchUser);