import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app.js';
import Producto from '../models/Producto.js';
import dotenv from 'dotenv';

dotenv.config();

jest.setTimeout(30000);

beforeAll(async () => {
  const url = process.env.MONGODB_URI;
  console.log('⚠️ Usando BD de desarrollo para pruebas');
  
  await mongoose.connect(url, {
    serverSelectionTimeoutMS: 5000
  });
});

afterEach(async () => {
  await Producto.deleteMany({});
  console.log('🧹 Productos eliminados');
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe('Pruebas de la API de productos', () => {
  
  // Producto de ejemplo con valores que cumplen el modelo
  const productoEjemplo = {
    codigo: 1001,
    nombre: 'Producto de prueba',
    precio: 1000,
    categoria: 'Electrodomestico'  // ← Valor permitido por el enum
  };

  test('GET /api/productos debe retornar todos los productos', async () => {
    await Producto.create(productoEjemplo);
    
    const res = await request(app).get('/api/productos');
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0].nombre).toBe(productoEjemplo.nombre);
  });

  test('GET /api/productos/:id debe retornar el producto', async () => {
    const productoCreado = await Producto.create(productoEjemplo);
    
    const res = await request(app).get(`/api/productos/${productoCreado._id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.nombre).toBe(productoEjemplo.nombre);
    expect(res.body.codigo).toBe(productoEjemplo.codigo);
    expect(res.body.precio).toBe(productoEjemplo.precio);
    expect(res.body.categoria).toBe(productoEjemplo.categoria);
  });

  test('GET /api/productos/:id debe retornar 404 si no existe', async () => {
    const idInvalido = new mongoose.Types.ObjectId();
    
    const res = await request(app).get(`/api/productos/${idInvalido}`);
    expect(res.statusCode).toBe(404);
    expect(res.body.error).toBe('Producto no encontrado');
  });

  test('POST /api/productos debe agregar un nuevo producto', async () => {
    const nuevoProducto = {
      codigo: 1002,  // ← Diferente código para no violar unique
      nombre: 'Producto nuevo',
      precio: 2500,
      categoria: 'Ropa'  // ← Valor permitido por el enum
    };
    
    const res = await request(app)
      .post('/api/productos')
      .send(nuevoProducto);
    
    expect(res.statusCode).toBe(201);
    expect(res.body.nombre).toBe(nuevoProducto.nombre);
    expect(res.body.codigo).toBe(nuevoProducto.codigo);
    expect(res.body.precio).toBe(nuevoProducto.precio);
    expect(res.body.categoria).toBe(nuevoProducto.categoria);
    
    // Verificar que se guardó
    const productoGuardado = await Producto.findById(res.body._id);
    expect(productoGuardado).not.toBeNull();
  });
});