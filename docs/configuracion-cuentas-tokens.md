# Configuracion de cuentas y tokens

## n8n
- Crear cuenta o usar instancia del docente.
- Crear workflow llamado: Generador Derecho Peticion - Clase 49.
- Agregar nodo Webhook con metodo POST y path generar-peticion.
- Copiar Test URL.
- Guardar en .env local como N8N_WEBHOOK_PETICION.
- No subir a GitHub.

## DeepSeek
- Crear cuenta en DeepSeek.
- Ir a seccion de API Keys.
- Crear API Key.
- Guardar en n8n como credencial.
- No pegar en codigo ni en GitHub.

## Google Sheets
- Crear hoja llamada: Seguimiento Peticiones Ciudadanas.
- Agregar columnas del modelo definido.
- Conectar en n8n con nodo Google Sheets.
- Guardar ID de hoja en .env local como GOOGLE_SHEETS_ID.

## Google Docs
- Crear carpeta en Drive: Programadores para la Paz - Peticiones Generadas.
- Crear plantilla de documento editable.
- Guardar ID de carpeta como GOOGLE_DRIVE_FOLDER_ID.

## Telegram
- Abrir BotFather en Telegram.
- Crear bot con /newbot.
- Guardar token en n8n como credencial.
- Obtener chat_id del grupo de prueba.
- No subir token a GitHub.

## Estado actual
Modo mock documentado. Si alguna cuenta falla, la tarea queda
Bloqueado parcialmente con comentario en ClickUp.