const express = require("express");
const router = express.Router();
const n8nService = require("../services/n8n.service");

router.post("/generar", async function(req, res) {
  const datos = req.body;
  if (!datos.ciudad || !datos.entidad || !datos.asunto || !datos.hechos || !datos.solicitud) {
    return res.status(400).json({ error: "Faltan campos obligatorios." });
  }
  const resultado = await n8nService.enviarPeticion(datos);
  res.json(resultado);
});

module.exports = router;