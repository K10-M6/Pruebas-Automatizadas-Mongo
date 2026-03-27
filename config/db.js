import mongoose from 'mongoose'

const conectarDB = async () => {
  try {
    const uri = process.env.MONGODB_URI
    await mongoose.connect(uri)
    console.log('Base de datos conectada')
  } catch (error) {
    console.log(error)
    process.exit(1)
  }
}

export default conectarDB