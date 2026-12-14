// Registro anónimo de uso de la calculadora y del test (Marketing 5.0, data-driven).
// Solo funciona si existe NEXT_PUBLIC_CALC_SHEETS_URL (script SEPARADO del formulario de opiniones).
// No se envían nombres ni datos de contacto.
export function registrarUso(datos) {
  const url = process.env.NEXT_PUBLIC_CALC_SHEETS_URL;
  if (!url) return;
  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(datos),
  }).catch(() => {});
}

// Agrupa la pérdida anual en rangos para no guardar cifras exactas.
export function rangoPerdida(anual) {
  if (anual < 100000) return "menos de S/ 100 mil";
  if (anual < 500000) return "S/ 100 mil a 500 mil";
  if (anual < 1000000) return "S/ 500 mil a 1 millón";
  return "más de S/ 1 millón";
}
