# NexiaBot (chatbot RAG de la web)

## Cómo funciona
1. El visitante escribe en el botón flotante amarillo (encima de WhatsApp).
2. `app/api/chat/route.js` (servidor de Vercel) busca en `lib/conocimiento.json` los 4 fragmentos más parecidos a la pregunta (`lib/rag.js`, BM25). **R**ecuperar.
3. Agrega esos fragmentos a las instrucciones del modelo. **A**umentar.
4. Gemini (o Groq) redacta la respuesta solo con ese conocimiento. **G**enerar. La respuesta muestra sus fuentes.
5. Si piden precio, cotización, demo o una persona, el bot "deriva" a Fabricio u Omar. **Es simulado**: no se envía nada.
6. No se guardan conversaciones.

## Conocimiento
- Solo `20-Soluciones-4.0` y `30-Clientes-Y-Feedback` de la bóveda, más `conocimiento/Calculadora_y_Test.md`.
- `40-Conocimiento-Base` y `00-Inbox` están bloqueadas en el script.
- Para actualizar después de cambiar notas en la bóveda:
  `node tools/sync-conocimiento.mjs ../nexia-core-boveda` y subir `lib/conocimiento.json`.

## Variables de Vercel (privadas, sin `NEXT_PUBLIC_`)
| Variable | Uso |
|---|---|
| `GEMINI_API_KEY` | Clave gratis de Google AI Studio (principal) |
| `GEMINI_MODEL` | Opcional. Por defecto `gemini-flash-lite-latest` (rápido); si hay límite, reintenta con `gemini-flash-latest` |
| `GROQ_API_KEY` | Opcional. Respaldo si Gemini falla, o principal si no hay clave de Gemini |
| `GROQ_MODEL` | Opcional. Por defecto `llama-3.3-70b-versatile` |

Nunca poner las claves en el código ni en el chat.
