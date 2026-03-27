import 'dotenv/config';
import express, { json } from 'express';
import cors from 'cors';
import router from './routes/producto.js';
import conectarDB from './config/db.js';

const app = express();
app.use(json());
app.use(cors());

app.use('/api/productos', router);

if (process.env.NODE_ENV !== 'test') {
  conectarDB();
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
}

export default app;