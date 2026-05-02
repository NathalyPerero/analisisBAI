const express = require('express');
const app = express();
app.use(express.json());

// Simulación de Base de Datos Institucional
const usuariosPermitidos = [
    { id: "2026001", nombre: "Nathaly Perero", huella: "hash_biometrico_1" }
];

// Endpoint: Solicitar Libro (Simula el brazo robótico entregando en < 3 min)
app.post('/api/biblioteca/solicitar', (req, res) => {
    const { usuarioId, libroId } = req.body;
    const usuario = usuariosPermitidos.find(u => u.id === usuarioId);
    
    if (!usuario) {
        return res.status(403).json({ error: "Acceso denegado: Usuario no registrado" });
    }

    res.status(200).json({
        mensaje: "Solicitud procesada con éxito",
        usuario: usuario.nombre,
        accion: `Brazo robótico localizando libro ${libroId}`,
        tiempoEstimado: "2 minutos" // Cumple con el estándar de la BAI
    });
});

module.exports = app;