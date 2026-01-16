import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { 
    type: String, 
    required: [true, 'É necessário um nome de usuário'],
    trim: true,
    minLength: 2,
    maxLength: 50,
     
    },
    
    email: {
    type: String, 
    required: [true, 'É necessário um email para o usuário'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/\S+@\S+\.\S+/, 'Por favor insira um email válido'],
    
    },
    password: {
        type: String,
        required: [true, 'É necessário definir uma senha'],
        minLength: 6
    }

}, { timestamps: true })

const User = mongoose.model('User', userSchema)

export default User