const express = require('express');
const app = express();

// Middlewares obligatorios
app.use(express.json());

// Importando las rutas
const authRoutes = require('./routes/auth.routes');
const mesasRoutes = require('./routes/mesa.routes');
const reservacionesRoutes = require('./routes/reservaciones.routes'); // <-- Agregada

// Ruta principal de bienvenida
app.get('/', (req, res) => {
    res.json({
        mensaje: 'Bienvenidos a la API de Restaurante',
        descripcion: 'API que gestiona mesas y reservaciones en base al rol del usuario',
        version: '1.0.0',
    });
});

// Usando las rutas en la API
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/mesas', mesasRoutes);
app.use('/api/v1/reservaciones', reservacionesRoutes); // <-- Agregada

// Servidor escuchando
app.listen(3000, () => {
    console.log("Hola, este es el servidor http://localhost:3000/");
});
