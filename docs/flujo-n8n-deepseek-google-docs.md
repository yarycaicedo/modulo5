# Flujo n8n - DeepSeek, Google Docs, Google Sheets y Telegram

## Objetivo
Recibir datos del formulario de derecho de peticion, mejorar redaccion con DeepSeek,
crear documento editable, registrar seguimiento y enviar alerta no sensible.

## Flujo
1. Webhook recibe datos desde Node.js.
2. Validacion basica de campos.
3. HTTP Request a DeepSeek.
4. Obtencion del texto generado.
5. Creacion de Google Docs editable.
6. Registro en Google Sheets.
7. Envio de mensaje no sensible por Telegram.
8. Respuesta a Node.js con estado y enlace.

## Webhook
- Metodo: POST
- Path: generar-peticion
- URL de prueba: configurar en .env local como N8N_WEBHOOK_PETICION

## Seguridad
- No subir .env.
- No pegar API keys en codigo.
- No enviar datos reales en clase.
- No enviar texto completo por Telegram.

## Estado actual
Modo mock documentado. Pendiente configuracion real de cuentas y tokens.