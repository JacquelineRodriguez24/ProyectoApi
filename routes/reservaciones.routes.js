const { Router } = require('express');
const router = Router();

// Importamos el controlador usando require
const { 
    crearReservacion, 
    obtenerMisReservaciones, 
    obtenerTodasReservaciones, 
    cambiarEstadoReservacion, 
    cancelarReservacion 
} = require('../controller/reservaciones.controller');

// POST /api/v1/reservaciones - Crear reservación (Cliente)
router.post('/', crearReservacion);

// GET /api/v1/reservaciones/mis - Mis reservaciones (Cliente)
router.get('/mis', obtenerMisReservaciones);

// GET /api/v1/reservaciones - Todas las reservaciones con filtros (Admin)
router.get('/', obtenerTodasReservaciones);

// PUT /api/v1/reservaciones/:id/estado - Cambiar estado (Admin)
router.put('/:id/estado', cambiarEstadoReservacion);

// DELETE /api/v1/reservaciones/:id - Cancelar propia reservación (Cliente)
router.delete('/:id', cancelarReservacion);

// Exportación en formato CommonJS
module.exports = router;

