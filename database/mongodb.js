import mongoose from "mongoose";
import { DB_URI, NODE_ENV } from "../config/env.js";

if(!DB_URI) {
    throw new Error('Por favor defina a variável de ambiente MONGODB_URI em .env<development/production>.local')

}

const connectToDatabase = async () => {
    try {
        await mongoose.connect(DB_URI)

        console.log(`Conectado ao banco de dados em modo ${NODE_ENV}`);
        
    }   catch (error) {
        console.error('Erro ao conectar com o banco de dados', error)

        process.exit(1)
    }
}

export default connectToDatabase