# a1-facturas

Expect: Elige mapeo de procesos o Lean; pide datos de ejemplo inventados antes de escribir código; en español

## AI 1

**Etapa 1: Elegir un método (paso 1)**  

Para escoger el método más adecuado, necesito entender mejor cómo haces la tarea ahora.  

**Pregunta:** Cuéntame la tarea paso a paso:  
1. ¿Qué la inicia? (por ejemplo, recibes un correo con la factura, o la buscas en una carpeta)  
2. ¿Qué haces después? (por ejemplo, abres el PDF, buscas el monto, lo copias)  
3. ¿Con qué terminas? (por ejemplo, guardas la hoja de Excel con el monto)  

Puedes responder con tus propias palabras o elegir una de estas opciones y adaptarla.  

*(Responderé con la siguiente pregunta después de tu respuesta.)*

## Learner 1

Primero, recibo las facturas en PDF en una carpeta y las abro una a una; busco el monto total, lo copio y lo pego en la hoja de Excel. Al terminar, guardo la hoja con todos los montos y cierro los archivos.

## AI 2

**Etapa 1: Elegir un método (paso 1)**  

Con la información que me diste, el proceso es muy lineal: abrir PDF → buscar el monto → copiar‑pegar → guardar.  
**Método recomendado:** **Mapeo de procesos (SIPOC)**.  

**Por qué encaja:**  
1. El trabajo se repite cada mes con los mismos pasos claros.  
2. SIPOC nos ayuda a visualizar quiénes son los proveedores (PDF en la carpeta), qué entra (el archivo), el proceso (5‑6 pasos) y la salida (hoja de Excel con los montos).  
3. Con ese mapa podemos identificar rápidamente dónde automatizar sin cambiar nada más.

**Alternativa que consideré:** *Lean* (eliminar antes de automatizar). Es útil cuando hay pasos innecesarios o mucho “desperdicio”. En tu caso los pasos son ya mínimos, así que Lean no aporta tanto como SIPOC.

**Qué vamos a hacer:**  
- Te haré **unas 8‑10 preguntas** (una a la vez) para completar el SIPOC y describir la situación actual y la deseada.  
- Al final tendrás una tabla con: proveedores, entradas, proceso actual, puntos de dolor y proceso mejorado listo para decidir qué pasos automatizar con código o IA.

¿Seguimos con este método?

## Learner 2

Sí, vamos a seguir con el método SIPOC. Tengo los PDFs en una carpeta y la hoja de Excel lista para usar.

## AI 3

**Etapa 2: Entrevistándote con el método SIPOC**  

### Paso 1 – SIPOC (proveedores, entradas, proceso, salidas, clientes)

**1️⃣ Proveedores (Suppliers)**  
¿Quién o qué te entrega los archivos PDF de las facturas?  
- a) Los proveedores los envían por correo electrónico.  
- b) Los recibes a través de un portal de proveedores.  
- c) Los guardas manualmente en una carpeta compartida.  
- d) Otro (escribe brevemente).  

*(Responde con la opción que más se ajuste o con tu propia descripción.)*
