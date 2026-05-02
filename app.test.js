const request = require('supertest');
const app = require('./app');

describe('Pruebas de Calidad - Sistema BAI', () => {
    test('Debe permitir acceso y entrega en menos de 3 minutos', async () => {
        const res = await request(app)
            .post('/api/biblioteca/solicitar')
            .send({ usuarioId: "2026001", libroId: "LIB-99" });
        
        expect(res.statusCode).toEqual(200);
        expect(res.body.tiempoEstimado).toBe("2 minutos"); // Validación de estándar
    });
});