import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const testConnection = async () => {
  try {
    console.log('Intentando conectar a:', process.env.MONGODB_URI_TEST);
    await mongoose.connect(process.env.MONGODB_URI_TEST, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('✅ Conexión exitosa a MongoDB');
    await mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error de conexión:', error.message);
  }
};

testConnection();
