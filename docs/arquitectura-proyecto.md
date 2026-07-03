# Arquitectura del Proyecto - Módulo 5

## Nombre del proyecto
Plataforma de Orientación y Peticiones Ciudadanas

## Descripción
Plataforma pedagógica para generar borradores de derechos de petición,
orientar rutas ciudadanas y registrar seguimiento básico con datos simulados.

## Estructura de carpetas

modulo5/
├── src/
│   ├── routes/        # Rutas de la API
│   ├── services/      # Lógica de negocio
│   ├── middleware/    # Middlewares de autenticación y validación
│   └── data/          # Datos simulados
├── public/
│   ├── css/           # Estilos
│   └── js/            # Scripts del frontend
├── docs/              # Documentación del proyecto
├── uploads/           # Archivos subidos (protegido)
├── logs/              # Logs del sistema (protegido)
├── tmp/               # Archivos temporales (protegido)
├── server.js          # Servidor principal
├── .env.example       # Variables de entorno de ejemplo
├── .gitignore         # Archivos ignorados por Git
└── README.md          # Documentación principal

## Tecnologías
- Node.js
- Express
- dotenv
- n8n (automatización)
- Telegram (notificaciones)
- GitHub Codespaces (entorno de desarrollo)

## Advertencia
Esta plataforma es pedagógica. No reemplaza asesoría jurídica real.
No usar datos personales reales durante la práctica.