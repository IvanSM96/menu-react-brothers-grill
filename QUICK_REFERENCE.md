# ⚡ Quick Reference - Tamaños y Accesibilidad

Guía rápida de consulta para desarrolladores.

---

## 📏 Tamaños de Fuente - Rápida Referencia

```css
/* TÍTULOS GRANDES */
.menu-enc {
  font-size: clamp(24px, 6vw, 40px);
}

/* SUBTÍTULOS */
.menu-sub {
  font-size: clamp(12px, 2.6vw, 15px);
}

/* TEXTO REGULAR */
.item {
  font-size: clamp(16px, 3vw, 19px);
}

/* DETALLES PEQUEÑOS */
.item-sub {
  font-size: clamp(11px, 2.4vw, 13px);
}

/* GRUPOS */
.item-group {
  font-size: clamp(14px, 2.7vw, 17px);
}

/* NOTAS */
.item-group-note {
  font-size: clamp(11px, 2.4vw, 13px);
}

/* FOOTER */
.menu-footer {
  font-size: clamp(12px, 2.5vw, 14px);
}

/* BADGES/ICONS */
.item-badge {
  font-size: clamp(14px, 2.7vw, 17px);
}
```

---

## 🏷️ ARIA Labels - Templates

### Sección

```jsx
<section aria-label="Sección de Alitas">
```

### Elemento de Lista

```jsx
<div role="listitem" aria-label="Alitas Picantes - $12.99">
```

### Región Especial

```jsx
<div role="region" aria-label="Códigos QR">
```

### Encabezado

```jsx
<div role="heading" aria-level="3">
```

### Info: Decorativo

```jsx
<span aria-hidden="true"></span>
```

---

## 🔧 Media Queries de Accesibilidad

### Movimiento Reducido

```css
@media (prefers-reduced-motion: reduce) {
  /* Sin animaciones, sin transforms */
}
```

### Contraste Mejorado

```css
@media (prefers-contrast: more) {
  /* Más opacidad, colores vibrantes */
}
```

### Modo Oscuro

```css
@media (prefers-color-scheme: dark) {
  /* Colores para modo oscuro */
}
```

---

## 🧪 Test Rápido

### Lighthouse

```
DevTools → Lighthouse → Accessibility
Meta: 90+/100
```

### Teclado

```
Tab → navegar
Shift+Tab → atrás
Enter → activar
```

### Screen Reader

```
NVDA: Descargar https://www.nvaccess.org/
JAWS: Pago (prueba gratuita disponible)
```

### Contrast Checker

```
https://webaim.org/resources/contrastchecker/
Meta: 4.5:1 (normal) o 3:1 (grande)
```

---

## 📦 Archivos Modificados

```
src/
├── App.jsx ..................... Roles ARIA, labels
├── App.css ..................... Tamaños clamp(), media queries a11y
├── components/
│   ├── MenuSection.jsx ......... <section>, role="list"
│   └── MenuItem.jsx ............ role="listitem", aria-labels
index.html ..................... Skip link, lang="es", meta tags
```

---

## 🎯 Checklist Pre-Deploy

- [ ] `npm run build` sin errores
- [ ] Lighthouse 90+/100
- [ ] Tab navigation funciona
- [ ] Screen reader lee todo
- [ ] Mobile responsive (`clamp()` ajusta)
- [ ] Sin media queries hardcodeadas para tamaño de fuente
- [ ] Todos los roles ARIA presentes
- [ ] Focus visible en azul/amarillo

---

## 🌐 Browser Support

- ✅ Chrome/Edge 75+
- ✅ Firefox 78+
- ✅ Safari 14+
- ✅ iOS Safari 14+
- ✅ Android Chrome 75+

`clamp()` es soportado en todos los browsers modernos.

---

## 📞 Contacto & Soporte

Si tienes preguntas sobre accesibilidad:

1. Consulta `ACCESIBILIDAD.md`
2. Consulta `DEVELOPER_GUIDE.md`
3. Visita [A11y Project](https://www.a11yproject.com/)
4. Contacta equipo de desarrollo

---

**Última actualización:** 16 enero 2026  
**Versión:** 2.0 (Con Accesibilidad Completa)
