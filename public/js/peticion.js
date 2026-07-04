function obtenerDatosFormulario() {
  return {
    ciudad: document.getElementById("ciudad").value.trim(),
    fecha: document.getElementById("fecha").value,
    entidad: document.getElementById("entidad").value.trim(),
    nombre: document.getElementById("nombre").value.trim(),
    tipoDocumento: document.getElementById("tipoDocumento").value,
    documento: document.getElementById("documento").value.trim(),
    correo: document.getElementById("correo").value.trim(),
    tipoPeticion: document.getElementById("tipoPeticion").value,
    asunto: document.getElementById("asunto").value.trim(),
    hechos: document.getElementById("hechos").value.trim(),
    solicitud: document.getElementById("solicitud").value.trim(),
    anexos: document.getElementById("anexos").value.trim(),
    aceptaRevision: document.getElementById("aceptaRevision").checked
  };
}

function validarDatos(datos) {
  const camposObligatorios = ["ciudad","fecha","entidad","nombre","tipoDocumento","documento","correo","tipoPeticion","asunto","hechos","solicitud"];
  for (const campo of camposObligatorios) {
    if (!datos[campo]) return "El campo " + campo + " es obligatorio.";
  }
  if (!datos.aceptaRevision) return "Debe aceptar que el documento es un borrador revisable.";
  return null;
}

function generarBorradorLocal(datos) {
  return datos.ciudad + ", " + datos.fecha + "\n\nSeñores\n" + datos.entidad + "\n\nAsunto: Derecho de petición - " + datos.asunto + "\n\nYo, " + datos.nombre + ", identificado(a) con " + datos.tipoDocumento + " No. " + datos.documento + ", respetuosamente presento la siguiente solicitud.\n\n1. Hechos o contexto\n" + datos.hechos + "\n\n2. Solicitud\n" + datos.solicitud + "\n\n3. Medio de notificación\n" + datos.correo + "\n\n4. Anexos\n" + (datos.anexos || "No se anexan documentos.") + "\n\nAtentamente,\n" + datos.nombre + "\n" + datos.tipoDocumento + " " + datos.documento + "\n\n--- BORRADOR PEDAGÓGICO: Debe revisarse antes de radicarse. ---";
}

document.getElementById("btnVistaPrevia").addEventListener("click", function() {
  const datos = obtenerDatosFormulario();
  const error = validarDatos(datos);
  if (error) { document.getElementById("vistaPrevia").textContent = "Error: " + error; return; }
  document.getElementById("vistaPrevia").textContent = generarBorradorLocal(datos);
});

document.getElementById("btnCopiar").addEventListener("click", function() {
  const texto = document.getElementById("vistaPrevia").textContent;
  if (!texto || texto.includes("Complete el formulario")) { alert("Primero genera la vista previa."); return; }
  navigator.clipboard.writeText(texto).then(function() { alert("Borrador copiado al portapapeles."); });
});

document.getElementById("formPeticion").addEventListener("submit", async function(e) {
  e.preventDefault();
  const datos = obtenerDatosFormulario();
  const error = validarDatos(datos);
  if (error) { document.getElementById("resultadoBackend").textContent = "Error: " + error; return; }
  try {
    const respuesta = await fetch("/api/peticiones/generar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos)
    });
    const resultado = await respuesta.json();
    document.getElementById("resultadoBackend").textContent = JSON.stringify(resultado, null, 2);
  } catch (err) {
    document.getElementById("resultadoBackend").textContent = "Error al conectar con el backend.";
  }
});