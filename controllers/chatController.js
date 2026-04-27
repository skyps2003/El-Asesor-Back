const Session = require('../models/Session');
const Lead = require('../models/Lead');

// ============================================================
//  TEXTOS CONSTANTES
// ============================================================
const MENSAJE_BIENVENIDA = `¡Hola! 👋 Bienvenido a **El Asesor**.
*Su Aliado Estratégico en Gestión y Defensa.*

Soy tu asistente virtual. Por favor, responde con el **NÚMERO** de la opción que deseas consultar:

1️⃣ Nuestros Servicios
2️⃣ Nuestras Sedes y Ubicaciones
3️⃣ Conoce a Nuestro Equipo
4️⃣ Horarios de Atención y Contacto
5️⃣ Hablar con un asesor`;

const MENU_SERVICIOS = `En **El Asesor** contamos con 7 divisiones principales. ¿Sobre cuál deseas más información? (Escribe el número):

1️⃣ Auditoría
2️⃣ Legal y Defensa Jurídica
3️⃣ Peritaje Judicial
4️⃣ Consultoría
5️⃣ Contabilidad y Tributación
6️⃣ Inversión y Negocios Internacionales
7️⃣ Asesoría en Procesos Penales
0️⃣ Volver al Menú Principal`;

const MENU_SEDES = `Contamos con oficinas a nivel nacional. ¿Qué sede te interesa?

1️⃣ Sede Principal (Abancay)
2️⃣ Sedes en Lima (Surco y Cercado)
3️⃣ Sede Cusco
4️⃣ Sede Challhuahuacho
0️⃣ Volver al Menú Principal`;

const MENSAJE_ERROR = `⚠️ No logré entender. Por favor, envía solo el **NÚMERO** de la opción que deseas, o escribe **0** para ver el menú principal.`;

// ============================================================
//  CONTROLADOR PRINCIPAL
// ============================================================
const procesarMensaje = async (req, res) => {
  try {
    const { userId, mensaje, text } = req.body;
    const inputTexto = (mensaje || text || '').trim();
    const cmd = inputTexto.toLowerCase();

    if (!userId || !inputTexto) {
      return res.status(400).json({ error: 'userId y mensaje son requeridos' });
    }

    // ── ESTADO 0: NUEVO USUARIO ──────────────────────────────
    let session = await Session.findOne({ userId });
    if (!session) {
      await Session.create({ userId, currentStep: 'MENU_PRINCIPAL' });
      return res.json({ respuesta: MENSAJE_BIENVENIDA });
    }

    session.lastInteraction = new Date();
    let respuestaBot = '';

    // ── MÁQUINA DE ESTADOS ───────────────────────────────────
    switch (session.currentStep) {

      // ── ESTADO 1: MENÚ PRINCIPAL ──────────────────────────
      case 'MENU_PRINCIPAL':
        if (cmd === '1') {
          session.currentStep = 'FLUJO_SERVICIOS';
          respuestaBot = MENU_SERVICIOS;

        } else if (cmd === '2') {
          session.currentStep = 'FLUJO_SEDES';
          respuestaBot = MENU_SEDES;

        } else if (cmd === '3') {
          // Info directa – se mantiene en MENU_PRINCIPAL
          respuestaBot = `👥 **Nuestro Equipo de Especialistas:**
• **MG.CPCC. Juan Jaramillo:** Fundador & CEO.
• **Dr. Cesar Holguino H.:** Abogado Penalista (Ex fiscal).
• **Dr. Jorge Ayquipa Mendoza:** Abogado (Laboral y civil).
• **José André Jaramillo A.:** Economista Especializado.
• **Dr.H.C. Víctor Aguirre Loaiza:** Ex magistrado y docente.

*(Escribe 0 para el menú o 5 para hablar con un asesor)*`;

        } else if (cmd === '4') {
          // Info directa – se mantiene en MENU_PRINCIPAL
          respuestaBot = `🕒 **Horarios de Atención:**
• Lunes a Viernes: 8:00 am – 6:00 pm
• Sábados: 9:00 am – 1:00 pm

📞 Tel/WhatsApp: +51 994 715 485
📧 Email: info@estudioelasesor.com

*(Escribe 0 para volver al menú principal)*`;

        } else if (cmd === '5') {
          session.currentStep = 'CAPTURA_LEAD_NOMBRE';
          respuestaBot = `Entendido. 👤 Te estoy transfiriendo con uno de nuestros especialistas.
Para brindarte una mejor atención, por favor escribe tu **Nombre y Apellido**:`;

        } else if (cmd === '0') {
          respuestaBot = MENSAJE_BIENVENIDA;

        } else {
          respuestaBot = MENSAJE_ERROR;
        }
        break;

      // ── ESTADO 2: FLUJO SERVICIOS ─────────────────────────
      case 'FLUJO_SERVICIOS':
        if (cmd === '1') {
          respuestaBot = `🔎 **Auditoría:** Visión objetiva para garantizar transparencia. Incluye: Auditoría Financiera, Operativa, Tributaria, Ambiental y Lavado de Activos.
*(Escribe 0 para volver o 5 para hablar con un asesor)*`;

        } else if (cmd === '2') {
          respuestaBot = `⚖️ **Legal y Defensa Jurídica:** Respaldo legal sólido. Procesos laborales, civiles, penales, Derecho Administrativo, Contratos y Propiedades.
*(Escribe 0 para volver o 5 para contactar un asesor)*`;

        } else if (cmd === '3') {
          respuestaBot = `📑 **Peritaje Judicial:** Dictámenes técnicos contable-financieros, Peritajes de Oficio/Parte, Delitos Económicos y Cálculos Especializados.
*(Escribe 0 para volver)*`;

        } else if (cmd === '4') {
          respuestaBot = `📈 **Consultoría:** Soluciones para optimización corporativa, saneamiento de activos, gestión empresarial y viabilidad de inversiones.
*(Escribe 0 para volver)*`;

        } else if (cmd === '5') {
          respuestaBot = `📊 **Contabilidad y Tributación:** Gestión fiscal integral, Defensa Administrativa (SUNAT), NIIF, Gestión Laboral y Constitución de empresas.
*(Escribe 0 para volver)*`;

        } else if (cmd === '6') {
          respuestaBot = `🌍 **Inversión y Negocios Internacionales:** Estrategias de mercado, financiamiento de proyectos y estructuración financiera global.
*(Escribe 0 para volver)*`;

        } else if (cmd === '7') {
          respuestaBot = `🛡️ **Asesoría en Procesos Penales:** Soporte técnico, litigios penales, prevención, compliance y manejo de evidencia.
*(Escribe 0 para volver)*`;

        } else if (cmd === '0') {
          session.currentStep = 'MENU_PRINCIPAL';
          respuestaBot = MENSAJE_BIENVENIDA;

        } else {
          respuestaBot = MENSAJE_ERROR;
        }
        break;

      // ── ESTADO 3: FLUJO SEDES ─────────────────────────────
      case 'FLUJO_SEDES':
        if (cmd === '1') {
          respuestaBot = `📍 **Sede Principal Abancay:** Av. Ayacucho Mz B Lote 7 Urb. Patibamba Baja - Distrito y Provincia de Abancay, Apurímac.
*(Escribe 0 para volver)*`;

        } else if (cmd === '2') {
          respuestaBot = `📍 **Lima Surco:** Av. Cristóbal de Peralta Sur 1545 Dpto.1602 Valle Hermoso.
📍 **Lima Cercado:** Av. Paseo de la República N° 291 Piso 15 Of. 1501.
*(Escribe 0 para volver)*`;

        } else if (cmd === '3') {
          respuestaBot = `📍 **Sede Cusco:** Urb. Los Nogales, calle Marcavalle Mz. N Lote 15, San Sebastian.
*(Escribe 0 para volver)*`;

        } else if (cmd === '4') {
          respuestaBot = `📍 **Sede Challhuahuacho:** Calle Coronel Francisco Bolognesi S/N – Plaza de Armas.
*(Escribe 0 para volver)*`;

        } else if (cmd === '0') {
          session.currentStep = 'MENU_PRINCIPAL';
          respuestaBot = MENSAJE_BIENVENIDA;

        } else {
          respuestaBot = MENSAJE_ERROR;
        }
        break;

      // ── ESTADO 4: CAPTURA NOMBRE ──────────────────────────
      case 'CAPTURA_LEAD_NOMBRE':
        session.tempData = { ...session.tempData, nombre: inputTexto };
        session.currentStep = 'CAPTURA_LEAD_CONSULTA';
        respuestaBot = `Gracias, **${inputTexto}**. Ahora, por favor describe brevemente cuál es tu caso, consulta legal o requerimiento contable:`;
        break;

      // ── ESTADO 5: CAPTURA CONSULTA ────────────────────────
      case 'CAPTURA_LEAD_CONSULTA':
        // Crear registro en la colección Leads
        await Lead.create({
          nombre: session.tempData?.nombre || 'Sin nombre',
          consulta: inputTexto,
          telefono: userId, // userId como identificador temporal
          estado: 'Pendiente'
        });

        // Limpiar tempData y volver al menú
        session.tempData = {};
        session.currentStep = 'MENU_PRINCIPAL';
        respuestaBot = `✅ **Solicitud Registrada.** Hemos recibido tu consulta. Un especialista de El Asesor revisará tu caso y se pondrá en contacto contigo a la brevedad posible.

*(Escribe 0 si deseas ver el menú principal nuevamente)*`;
        break;

      // ── DEFAULT: seguridad ────────────────────────────────
      default:
        session.currentStep = 'MENU_PRINCIPAL';
        respuestaBot = MENSAJE_BIENVENIDA;
        break;
    }

    await session.save();
    return res.json({ respuesta: respuestaBot });

  } catch (error) {
    console.error('❌ Error en el controlador:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
};

module.exports = { procesarMensaje };
