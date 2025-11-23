// const mongoose = require("mongoose");
// module.exports = async ()=>{
// try{
// await mongoose.connect(process.env.MONGO_URI);
// console.log("connected to mongodb")
// }catch(error){
// console.log("Connection Failed To MongoDB" , error)
// }


// }

const mongoose = require("mongoose");

const connectToDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Connection Failed to MongoDB:", error.message);
    process.exit(1); // يقفل السيرفر لو فيه مشكلة في الاتصال
  }
};

module.exports = connectToDb;





