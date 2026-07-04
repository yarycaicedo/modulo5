async function enviarPeticion(datos) {
  const webhookUrl = process.env.N8N_WEBHOOK_PETICION;
  if (!webhookUrl || webhookUrl === "" || process.env.APP_ENV === "development") {
    console.log("INFO: n8n en modo mock. No se envía webhook real.");
    return {
      estado: "mock",
      mensaje: "Borrador generado en modo de prueba. Conexión real con n8n se configurará en Clase 49.",
      datos: {
        ciudad: datos.ciudad,
        entidad: datos.entidad,
        asunto: datos.asunto,
        tipoPeticion: datos.tipoPeticion
      }
    };
  }
  try {
    const fetch = require("node-fetch");
    const respuesta = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos)
    });
    const resultado = await respuesta.json();
    return resultado;
  } catch (error) {
    console.error("ERROR n8n:", error.message);
    return { estado: "error", mensaje: "No se pudo conectar con n8n." };
  }
}

module.exports = { enviarPeticion };