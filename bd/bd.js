

import mongoose from 'mongoose';

async function conectarBD() {
    try {
        const respuestaMonho= await mongoose.connect("mongodb://localhost:27017/proyecto")
        console.log('Conectado a la base de datos:')
   
        }
    catch (error) {
        console.error('Error al conectar a la base de datos:', error);
    }
}

export default conectarBD;