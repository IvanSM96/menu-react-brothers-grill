# ⚡ Datos Movidos a public/ - Resumen Rápido

## ✅ Qué Cambió

**Archivo de datos AHORA está en:**

```
public/datos.json
```

**Antes estaba en:**

```
src/datos.js (ELIMINADO)
```

---

## 🚀 Ventaja Principal

### ⏱️ Actualizar el Menú es **INSTANTÁNEO**

| Acción          | Antes            | Ahora             |
| --------------- | ---------------- | ----------------- |
| Editar datos    | src/datos.js     | public/datos.json |
| Guardar archivo | Ctrl+S           | Ctrl+S            |
| Compilación     | ⏳ 2-5s          | ✨ <1s            |
| Resultado       | Rebuild completo | Carga directa     |

---

## 🎯 Pasos para Editar

### 1. Abre el archivo

```
public/datos.json
```

### 2. Edita lo que necesites

- Precios
- Nombres
- Descripciones
- QRs
- Footer

### 3. Guarda (Ctrl+S)

### 4. ¡Listo! Se actualiza automáticamente ✨

---

## 📝 Ejemplo: Cambiar un Precio

### Busca en public/datos.json:

```json
{ "name": "Quesadilla", "price": 33 }
```

### Cambia a:

```json
{ "name": "Quesadilla", "price": 37 }
```

### Guarda → Se actualiza al instante

---

## 🏗️ Estructura de datos.json

```json
{
  "menu": {
    "left": [ ... ],    ← Columna izquierda
    "right": [ ... ]    ← Columna derecha
  },
  "qr": { ... },        ← Códigos QR
  "footer": { ... }     ← Pie de página
}
```

---

## 🔍 Validar JSON

Si los cambios no funcionan:

1. Abre VSCode
2. Busca extensión "JSON Formatter"
3. Click derecho en archivo → "Format Document"
4. O pega el contenido en [JSONLint.com](https://jsonlint.com/)

---

## ❌ Puedo Eliminar src/datos.js

**Sí**, puedes eliminar:

```bash
rm src/datos.js
```

Ya no se usa.

---

## 💡 Casos de Uso

### Cambiar Precios Diarios

```json
{ "name": "Especial del Día", "price": 45 }
```

### Agregar Promociones

```json
{ "name": "Combo", "price": 60, "badge": "🔥" }
```

### Actualizar Contacto QR

```json
"qr": {
  "order": {
    "url": "https://wa.me/message/NUEVO_ID"
  }
}
```

---

## 📚 Documentación Completa

Para más detalles, lee:

```
📄 DATOS_EDITAR.md
```

---

**¿Necesitas cambiar el menú? ¡Abre public/datos.json y edita! 🎉**
