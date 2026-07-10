const mongoose = require('mongoose');

const connectDB=()=>{
    try {
    const connection = mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected Successfully: ${connection.connection.host}`)
 } catch (error) {
    console.error("❌ MongoDB Connection Failed");
    console.error(error.message);
    process.exit(1);
}
}

export default connectDB;