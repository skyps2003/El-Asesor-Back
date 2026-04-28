require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const chatRoutes = require('./routes/chatRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // Permite recibir JSON del frontend

// Rutas
app.get('/', (req, res) => {
  res.send('El Asesor Backend está funcionando correctamente 🚀');
});
app.use('/api/chat', chatRoutes);

// Conexión a MongoDB y Arranque del Servidor
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Base de datos conectada');
    app.listen(process.env.PORT || 5000, () => {
      console.log(`🚀 Servidor corriendo en el puerto ${process.env.PORT || 5000}`);
    });
  })
  .catch((err) => console.log('❌ Error conectando a BD:', err));
