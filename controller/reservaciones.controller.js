const prisma = require('../prisma/client');

// 1. Crear reservación
const crearReservacion = async (req, res) => {
    try {
        const { mesaId, fecha, hora } = req.body;
        const usuarioId = req.usuario?.id || req.body.usuarioId; 

        const existeReservacion = await prisma.reservacion.findFirst({
            where: {
                mesaId: parseInt(mesaId),
                fecha: new Date(fecha),
                hora: hora,
                estado: { not: 'CANCELADA' }
            }
        });

        if (existeReservacion) {
            return res.status(400).json({ message: 'La mesa no está disponible en esa fecha y hora.' });
        }

        const nuevaReservacion = await prisma.reservacion.create({
            data: {
                usuarioId,
                mesaId: parseInt(mesaId),
                fecha: new Date(fecha),
                hora,
                estado: 'PENDIENTE'
            }
        });

        return res.status(201).json(nuevaReservacion);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

// 2. Mis reservaciones
const obtenerMisReservaciones = async (req, res) => {
    try {
        const usuarioId = req.usuario?.id; 
        const reservaciones = await prisma.reservacion.findMany({
            where: { usuarioId }
        });
        return res.json(reservaciones);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

// 3. Todas las reservaciones (Admin)
const obtenerTodasReservaciones = async (req, res) => {
    try {
        const { estado, fecha } = req.query;
        let filtros = {};

        if (estado) filtros.estado = estado;
        if (fecha) filtros.fecha = new Date(fecha);

        const reservaciones = await prisma.reservacion.findMany({
            where: filtros,
            include: { usuario: true, mesa: true }
        });

        return res.json(reservaciones);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

// 4. Cambiar estado (Admin)
const cambiarEstadoReservacion = async (req, res) => {
    try {
        const { id } = req.params;
        const { estado } = req.body;

        const reservacionActualizada = await prisma.reservacion.update({
            where: { id: parseInt(id) },
            data: { estado }
        });

        return res.json(reservacionActualizada);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

// 5. Cancelar reservación (Cliente)
const cancelarReservacion = async (req, res) => {
    try {
        const { id } = req.params;
        const usuarioId = req.usuario?.id;

        const reservacion = await prisma.reservacion.findUnique({
            where: { id: parseInt(id) }
        });

        if (!reservacion) {
            return res.status(404).json({ message: 'Reservación no encontrada' });
        }

        if (req.usuario?.rol !== 'Admin' && reservacion.usuarioId !== usuarioId) {
            return res.status(403).json({ message: 'No tienes permiso para cancelar esta reservación' });
        }

        const reservacionCancelada = await prisma.reservacion.update({
            where: { id: parseInt(id) },
            data: { estado: 'CANCELADA' }
        });

        return res.json({ message: 'Reservación cancelada con éxito', reservacionCancelada });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

// Exportación en formato CommonJS
module.exports = {
    crearReservacion,
    obtenerMisReservaciones,
    obtenerTodasReservaciones,
    cambiarEstadoReservacion,
    cancelarReservacion
};
