const mongoose=require('mongoose');

async function main(){
    console.log("abhinav");
    console.log(process.env.DB_CONNECT_STRING);
    mongoose.connect(process.env.DB_CONNECT_STRING)
}
module.exports=main;