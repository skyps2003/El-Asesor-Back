const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  telefono: { type: String },
  consulta: { type: String },
  estado: { 
    type: String, 
    default: 'Pendiente', // Pendiente, Contactado, Cerrado
    enum: ['Pendiente', 'Contactado', 'Cerrado']
  },
  fechaRegistro: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Lead', leadSchema);
