# Registrar el uso de la calculadora y del test en Google Sheets (opcional)

La calculadora y el test de madurez funcionan sin esto. Si quieres saber **qué sectores y causas** consultan más (enfoque *data-driven* de Marketing 5.0), crea una hoja y un script **separados** del formulario de opiniones. El formulario de opiniones y su script no se tocan.

No se guardan nombres ni datos de contacto: solo sector, causa, horas de parada al mes, un **rango** de pérdida anual y el nivel del test.

## Pasos (unos 5 minutos)

1. En Google Drive crea una hoja nueva llamada **NexiaCore_Calculadora**.
2. Renombra la primera pestaña a **Usos** y en la fila 1 escribe:
   `Fecha | Tipo | Sector | Causa | Horas al mes | Rango de pérdida anual | Nivel del test | Puntos`
3. Menú **Extensiones → Apps Script**. Ponle de nombre **NexiaCore_Calculadora_Script**, borra el código y pega esto:

```js
function doPost(e) {
  var hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Usos");
  var d = JSON.parse(e.postData.contents);
  if (d.tipo !== "calculadora" && d.tipo !== "test-madurez") {
    return ContentService.createTextOutput("ignorado");
  }
  hoja.appendRow([
    new Date(), d.tipo, d.sector || "", d.causa || "",
    d.horas_mes || "", d.rango_perdida_anual || "", d.nivel || "", d.puntos || ""
  ]);
  return ContentService.createTextOutput("ok");
}
```

4. **Implementar → Nueva implementación → Tipo: Aplicación web**.
   - Ejecutar como: **Yo**.
   - Quién tiene acceso: **Cualquier persona**.
5. Google pedirá permisos: elige tu cuenta, pulsa **Configuración avanzada → Ir a NexiaCore_Calculadora_Script (no seguro)** y luego **Permitir**. Es normal: el script es tuyo y solo escribe en esta hoja.
6. Copia la **URL de la aplicación web** (termina en `/exec`) y pégala en Vercel como variable nueva `NEXT_PUBLIC_CALC_SHEETS_URL` (**Settings → Environment Variables**), y vuelve a desplegar.

> La URL es pública por diseño: cualquiera que la conozca puede enviar filas. Para un proyecto académico es suficiente.
