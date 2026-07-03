# Preparación para Google Docs y Word editable

## Objetivo
Preparar la estructura para que en clases posteriores el sistema genere documentos editables en Google Docs y Word.

## Plan de integración
- n8n recibirá los datos del formulario.
- n8n enviará los datos a Google Docs mediante la API.
- El documento generado será editable por el solicitante.
- El enlace del documento se enviará por Telegram o correo.

## Estructura esperada del documento
- Encabezado con ciudad y fecha.
- Destinatario.
- Asunto.
- Cuerpo con hechos, solicitud y finalidad.
- Medio de notificación.
- Cierre y firma.
- Advertencia de borrador.

## Nota de seguridad
No incluir datos personales reales en pruebas. No subir tokens ni credenciales.