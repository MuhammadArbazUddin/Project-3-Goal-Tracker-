import 'dotenv/config';
import mongoose from 'mongoose';

const connectDB = async () => {
    
    const URI = "mongodb+srv://mauak44_db_user:lzPDC0zm3EUodhYG@cluster0.roopsxn.mongodb.net/?appName=Cluster0"

    try {
        await mongoose.connect(URI);
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
    }
};

export default connectDB;