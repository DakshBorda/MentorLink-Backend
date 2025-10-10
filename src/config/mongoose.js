const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config(); 

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://certificate1601_db_user:jP7kIF011VPqoysg@mentors.x0k0ybj.mongodb.net/mentors', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            autoIndex: false, 
           
        });
        console.log(" Connected to MongoDB successfully!");
    } catch (error) {
        console.error(" MongoDB connection error:", error);
        process.exit(1);
    }
};

module.exports = connectDB;
