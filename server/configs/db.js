import mongoose from "mongoose";

export const dbConnection=()=>{
    mongoose.connect(process.env.MONGO_URI,{
        dbName:"MERN_STACK_MOVIE_TICKET_BOOKING_APP"
    })
    .then(()=>{
        console.log("connected to database successfully")
    })
    .catch((err)=>{
        console.log(`some error occured while connecting to database ${err}`)
    })
}