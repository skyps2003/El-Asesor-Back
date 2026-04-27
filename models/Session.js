const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    unique: true // Un usuario = Una sesión activa
  },
  currentStep: {
    type: String,
    default: 'MENU_PRINCIPAL'
  },
  // Campo temporal para guardar datos mientras navega (ej. si le pedimos el nombre)
  tempData: {
    nombre: String,
    telefono: String,
    consulta: String
  },
  lastInteraction: {
    type: Date,
    default: Date.now,
    expires: 86400 // La sesión se borra sola después de 24 horas (opcional)
  }
});

module.exports = mongoose.model('Session', sessionSchema);
