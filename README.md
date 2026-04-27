# Backend de Chatbot "El Asesor"

Este es el servidor (API REST) para el chatbot estático de "El Asesor", construido con **Node.js, Express y MongoDB**.

## Arquitectura

El proyecto sigue el patrón MVC (Modelo-Vista-Controlador) y actúa como una "Máquina de Estados". 

- **Controlador (`controllers/chatController.js`)**: Es el cerebro. Lee el mensaje del usuario y su paso actual (`currentStep`), y decide qué mensaje devolver.
- **Modelos (`models/Session.js` y `models/Lead.js`)**: Definen la estructura de los datos en MongoDB.
  - `Session`: Guarda en qué parte del menú está navegando el usuario.
  - `Lead`: Guarda los contactos que desean hablar con un humano.
- **Rutas (`routes/chatRoutes.js`)**: Expone el endpoint `/api/chat` que consume el frontend en React.

## Requisitos Previos

- Node.js instalado (v16+)
- Conexión a Internet (para acceder a MongoDB Atlas)

## Instalación y Configuración

1. En la terminal, asegúrate de estar en esta carpeta (`/back`).
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Revisa el archivo `.env` en la raíz de la carpeta `back`. Debe contener lo siguiente:
   ```env
   PORT=3000
   MONGO_URI=mongodb+srv://terateniete_db_user:eMYNn8ULMzyIL7TJ@chatbot.wfxjzfc.mongodb.net/?appName=Chatbot
   ```

## Ejecución del Servidor

Para iniciar el servidor en modo de desarrollo (usando `node`, o `nodemon` si lo instalaste globalmente):

```bash
node server.js
```

Si todo está correcto, deberías ver en la consola:
```text
✅ Base de datos conectada
🚀 Servidor corriendo en el puerto 3000
```

## Pruebas de API

Puedes probar el bot enviando un `POST` a `http://localhost:3000/api/chat` con un cuerpo JSON:

```json
{
  "userId": "usuario_123",
  "mensaje": "1"
}
```

El servidor responderá con el texto que debe mostrar el bot en pantalla y actualizará el estado del usuario en la base de datos automáticamente.
# El-Asesor-Back
