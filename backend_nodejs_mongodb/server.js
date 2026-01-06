const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const movieRoutes = require('./routes/movies');
const app = express();
const port = 3000;
// Middleware
app.use(bodyParser.json());
app.use(cors()); // Habilita CORS para todas las rutas
// Rutas
app.use('/api/movies', movieRoutes);

// Conectar a MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/moviesdb', {
serverSelectionTimeoutMS: 5000, // Tiempo de espera en milisegundos para
//seleccionar el servidor
socketTimeoutMS: 45000, // Tiempo de espera en milisegundos para
//operaciones en el socket
}).then(() => {
console.log('Conectado a MongoDB');
app.listen(port, () => {
console.log(`Servidor corriendo en http://localhost:${port}`);
});
}).catch(err => {
console.error('Error al conectar a MongoDB', err);
});