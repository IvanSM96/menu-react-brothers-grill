# 📋 Guía - Datos del Menú (public/datos.json)

El archivo `datos.json` ahora está en la carpeta `public/` para que puedas editarlo **sin necesidad de hacer rebuild** del proyecto.

---

## 📍 Ubicación del Archivo

```
proyecto/
├── public/
│   ├── datos.json ...................... ← AQUÍ ESTÁ AHORA
│   ├── BG.svg
│   └── BGMono.svg
├── src/
│   ├── datos.js ....................... ← Eliminado (ya no se usa)
│   └── App.jsx ........................ ← Ahora carga desde public
```

---

## 🔄 Cómo Funcionan los Cambios

### Antes ❌

```
1. Editas src/datos.js
2. Guardas
3. El bundler (Vite) compila el código
4. Se recarga la página
⏱️ Tiempo: 2-5 segundos
```

### Ahora ✅

```
1. Editas public/datos.json
2. Guardas
3. El navegador recarga automáticamente
4. Se carga el JSON directamente
⏱️ Tiempo: <1 segundo (más rápido)
```

---

## ✏️ Editar el Menú

### Opción 1: Editor de Código

1. Abre `public/datos.json`
2. Edita los precios, nombres, o secciones
3. Guarda (Ctrl+S)
4. El menú se actualiza automáticamente ✨

### Opción 2: Validar el JSON

Si editas manualmente, asegúrate de que el JSON sea válido:

```bash
# En terminal (Windows/Mac/Linux)
node -c public/datos.json

# O usar VSCode: Extensión "JSON Formatter"
```

---

## 📐 Estructura del Archivo

### Secciones Principales

```json
{
  "menu": { ... },      ← Las secciones del menú
  "qr": { ... },        ← Códigos QR
  "footer": { ... }     ← Pie de página
}
```

---

## 🍽️ Agregar un Nuevo Platillo

### Ejemplo: Agregar "Tacos de Camarón"

1. Abre `public/datos.json`
2. Busca la sección `"tacos"` en `menu.left`
3. Dentro de `items`, agrega:

```json
{
  "type": "item",
  "name": "Camarón",
  "price": 35,
  "badge": "⭐",
  "subtitle": ["Frescos y sazonados"]
}
```

**Resultado:**

```json
{
  "id": "tacos",
  "title": "Tacos",
  "subtitle": ["Todos los tacos incluyen papas"],
  "items": [
    { "type": "item", "name": "Bistec", "price": 28 },
    { "type": "item", "name": "Pechuga Asada", "price": 28 },
    // ... otros tacos ...
    {
      "type": "item",
      "name": "Camarón",
      "price": 35,
      "badge": "⭐",
      "subtitle": ["Frescos y sazonados"]
    }
  ]
}
```

4. Guarda y ¡listo! El menú se actualiza automáticamente.

---

## 🏷️ Propiedades de un Item

```json
{
  "type": "item",                    ← Siempre "item" para platillos
  "name": "Nombre del Platillo",    ← Visible en el menú
  "price": 50,                      ← Precio (número sin $)
  "badge": "⭐",                     ← Opcional: emoji o insignia
  "subtitle": [                     ← Opcional: detalles adicionales
    "Detalle 1",
    "Detalle 2"
  ]
}
```

---

## 📂 Estructura Completa

### Sección de Menú

```json
{
  "id": "tacos",                      ← ID único (sin espacios)
  "title": "Tacos",                   ← Título visible
  "subtitle": ["Descripción 1", ...], ← Opcional: textos descriptivos
  "items": [
    { "type": "item", "name": "...", "price": 28 },
    { "type": "subtitle", "label": "...", "subtitle": [...] }
  ]
}
```

### Items de Subtítulo (Grupos)

Para agrupar opciones (como "Proteínas:"):

```json
{
  "type": "subtitle",
  "label": "Proteínas:",
  "subtitle": ["Bistec", "Pechuga", "Arrachera"],
  "badge": "⭐",  ← Opcional
  "note": "Elige una opción"  ← Opcional
}
```

---

## 📝 Cambios Comunes

### Actualizar un Precio

**De:**

```json
{ "name": "Quesadilla", "price": 33 }
```

**A:**

```json
{ "name": "Quesadilla", "price": 37 }
```

### Cambiar un Nombre

**De:**

```json
{ "name": "Agua Natural" }
```

**A:**

```json
{ "name": "Agua Purificada" }
```

### Agregar una Insignia Especial

**De:**

```json
{ "name": "Arrachera", "price": 33 }
```

**A:**

```json
{ "name": "Arrachera", "price": 33, "badge": "🔥" }
```

**Insignias populares:**

- `⭐` Estrella (favorito)
- `🔥` Fuego (picante)
- `💚` Corazón (vegano/saludable)
- `✨` Brillo (nuevo)
- `🏆` Trofeo (premium)

### Agregar Detalles a un Platillo

**De:**

```json
{ "name": "Quesadilla", "price": 33 }
```

**A:**

```json
{
  "name": "Quesadilla",
  "price": 33,
  "subtitle": ["Queso de Oaxaca", "Recién hecha"]
}
```

---

## 🔗 Códigos QR

Edita en `qr`:

```json
"qr": {
  "menu": {
    "label": "Visita nuestra página",        ← Texto del botón
    "description": "Fotos, ingredientes...", ← Descripción pequeña
    "url": "http://brothersgrill.com.mx"    ← URL destino
  },
  "order": {
    "label": "Pedidos",
    "description": "Ordena aquí sin hacer fila",
    "url": "https://wa.me/message/..."       ← WhatsApp o URL
  }
}
```

---

## 🧾 Footer (Pie de Página)

Edita en `footer`:

```json
"footer": {
  "payments": [
    "Pago con tarjeta",
    "Efectivo",
    "Transferencia",
    "Criptomonedas"  ← Agregar más opciones aquí
  ],
  "notes": [
    "Precios en pesos mexicanos",
    "Pregunta por promociones del día",
    "Abierto: 11am - 10pm"  ← Agregar más notas
  ]
}
```

---

## 🧪 Validar JSON

Si recibe error de JSON inválido:

### Errores Comunes

```json
// ❌ MALO: Coma faltante
{ "name": "Taco" "price": 28 }

// ✅ BIEN: Con coma
{ "name": "Taco", "price": 28 }

// ❌ MALO: Comillas simples
{ 'name': 'Taco' }

// ✅ BIEN: Comillas dobles
{ "name": "Taco" }

// ❌ MALO: Coma después de último item
{ "items": [item1, item2,] }

// ✅ BIEN: Sin coma al final
{ "items": [item1, item2] }
```

### Herramientas de Validación Online

- [JSONLint](https://jsonlint.com/)
- [JSON Validator](https://www.jsonschemavalidator.net/)

---

## 🚀 Flujo de Actualización

```
1. Abres public/datos.json
2. Haces cambios
3. Guardas (Ctrl+S)
4. VSCode muestra notificación (opcional)
5. Recarga automática en el navegador
6. ¡Menú actualizado! ✨
```

**Sin esperar compilación, sin rebuild, sin npm run build**

---

## 📱 Sincronización en Vivo

El archivo `datos.json` se recarga:

- ✅ En dev (`npm run dev`)
- ✅ En producción después del build
- ✅ Desde cualquier dispositivo (sin caché)

---

## ⚠️ Backup Recomendado

Antes de cambios grandes:

```bash
# Copiar el archivo como respaldo
cp public/datos.json public/datos.backup.json

# Así puedes volver atrás si algo falla
```

---

## 🔗 Migración desde src/datos.js

### ¿Qué pasó?

**Antes:**

- Archivo: `src/datos.js`
- Se importaba: `import { menu, qr, footer } from "./datos"`
- Requería rebuild al cambiar

**Ahora:**

- Archivo: `public/datos.json`
- Se carga dinámicamente con `fetch()`
- Se actualiza al instante ✨

### ¿Debo eliminar src/datos.js?

Sí, puedes eliminar `src/datos.js` si no lo necesitas más:

```bash
# Eliminar el archivo viejo
rm src/datos.js

# O en Windows
del src\datos.js
```

No hay problema si lo dejas, simplemente no se usa.

---

## 🎯 Tips Profesionales

### Mantener Orden Alfabético

```json
"items": [
  { "name": "Agua" },
  { "name": "Café" },
  { "name": "Licuado" }
]
```

### Agrupar por Categoría

```json
"left": [
  { "title": "Bebidas", ... },
  { "title": "Desayunos", ... },
  { "title": "Alimentos", ... }
]
```

### Controlar Visibilidad

En el URL agrega parámetros:

```
?logo=1&qr=1&footer=1   ← Mostrar todo
?logo=0&qr=0&footer=0   ← Mostrar solo menú
?logo=1&qr=0&footer=1   ← Combinaciones custom
```

---

## 📞 Soporte

**¿Los cambios no se ven?**

1. ✅ Verifica que el JSON sea válido
2. ✅ Guarda el archivo (Ctrl+S)
3. ✅ Recarga la página (F5 o Cmd+R)
4. ✅ Limpia caché (Ctrl+Shift+Delete)

**¿Error al cargar?**

- Abre DevTools (F12)
- Tab "Console"
- Busca mensajes de error rojo
- Verifica que `public/datos.json` exista

---

**¡Ahora puedes editar el menú sin compilar! 🚀**
