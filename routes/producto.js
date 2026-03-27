import express from 'express';
import Producto from '../models/Producto.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const productos = await Producto.find();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id);
    if (producto) {
      res.json(producto);
    } else {
      res.status(404).json({ error: 'Producto no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


router.post('/', async (req, res) => {
  try {
    const nuevoProducto = new Producto({
      codigo: req.body.codigo,
      nombre: req.body.nombre,
      precio: req.body.precio,
      categoria: req.body.categoria
    });
    await nuevoProducto.save();
    res.status(201).json(nuevoProducto);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const productoActualizado = await Producto.findByIdAndUpdate(
      req.params.id,
      {
        codigo: req.body.codigo,
        nombre: req.body.nombre,
        precio: req.body.precio,
        categoria: req.body.categoria
      },
      { new: true, runValidators: true }
    );
    
    if (productoActualizado) {
      res.json(productoActualizado);
    } else {
      res.status(404).json({ error: 'Producto no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const productoEliminado = await Producto.findByIdAndDelete(req.params.id);
    
    if (productoEliminado) {
      res.json({ 
        mensaje: 'Producto Eliminado', 
        producto: productoEliminado 
      });
    } else {
      res.status(404).json({ error: 'Producto no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;